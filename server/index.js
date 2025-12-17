import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fetch from 'node-fetch';
import * as cheerio from 'cheerio';
import { getJson } from 'serpapi';
import { scrapeGoogleAIOverview } from './googleScraper.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5174;
const SERPAPI_KEY = process.env.SERPAPI_KEY;
// Default to SerpAPI (more reliable citations), use direct scraping only if explicitly enabled
const USE_DIRECT_SCRAPING = process.env.USE_DIRECT_SCRAPING === 'true';

// Middleware
app.use(cors());
app.use(express.json());

/**
 * Helper function to extract full snippet text from a URL with text fragment
 * @param {string} url - URL with #:~:text= fragment
 * @returns {Promise<string|null>} - Full extracted text or null
 */
async function extractFullSnippetFromURL(url) {
  try {
    if (!url || !url.includes('#:~:text=')) {
      return null;
    }

    // Extract text fragment parameters
    const textFragmentMatch = url.match(/#:~:text=([^&]*)/);
    if (!textFragmentMatch) {
      return null;
    }

    const encodedText = textFragmentMatch[1];
    const decodedText = decodeURIComponent(encodedText);
    const parts = decodedText.split(',');

    // Get start and end markers
    let startText = parts[0];
    let endText = parts.length > 1 ? parts[parts.length - 1] : null;

    // Remove prefix/suffix markers (ending with - or starting with -)
    if (startText.endsWith('-')) {
      startText = startText.slice(0, -1);
    }
    if (endText && endText.startsWith('-')) {
      endText = endText.slice(1);
    }

    // Fetch the webpage (without hash fragment)
    const baseUrl = url.split('#')[0];
    const response = await fetch(baseUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; NerdOptimize/1.0; +https://nerdoptimize.com)'
      },
      timeout: 10000 // 10 second timeout
    });

    if (!response.ok) {
      console.warn(`Failed to fetch ${baseUrl}: ${response.status}`);
      return null;
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    // Remove script and style tags
    $('script, style, nav, header, footer').remove();

    // Get all text content
    const bodyText = $('body').text();

    // Clean up whitespace
    const cleanText = bodyText.replace(/\s+/g, ' ').trim();

    // Find the text between start and end markers
    const startIndex = cleanText.indexOf(startText);
    if (startIndex === -1) {
      console.warn(`Start text not found in page: ${startText.substring(0, 50)}...`);
      return null;
    }

    if (!endText) {
      // No end marker, return a reasonable chunk (500 chars)
      const snippet = cleanText.substring(startIndex, startIndex + 500);
      return snippet;
    }

    // Find end marker after start position
    const endIndex = cleanText.indexOf(endText, startIndex);
    if (endIndex === -1) {
      console.warn(`End text not found in page: ${endText.substring(0, 50)}...`);
      // Return from start to reasonable length
      return cleanText.substring(startIndex, startIndex + 500);
    }

    // Extract the full text between markers (including end marker text)
    const fullSnippet = cleanText.substring(startIndex, endIndex + endText.length);
    return fullSnippet;

  } catch (error) {
    console.error('Error extracting snippet from URL:', error.message);
    return null;
  }
}

/**
 * Enrich references array with full snippets extracted from webpages
 * @param {Array} references - Array of reference objects
 */
async function enrichReferencesWithFullSnippets(references) {
  if (!Array.isArray(references) || references.length === 0) {
    return;
  }

  // Process references in parallel (limit to 5 concurrent requests to be polite)
  const batchSize = 5;
  for (let i = 0; i < references.length; i += batchSize) {
    const batch = references.slice(i, i + batchSize);

    await Promise.all(
      batch.map(async (ref) => {
        if (ref.link) {
          const fullSnippet = await extractFullSnippetFromURL(ref.link);
          if (fullSnippet) {
            // Store original snippet as fallback
            ref.snippet_original = ref.snippet;
            // Replace with full snippet
            ref.snippet = fullSnippet;
            console.log(`✓ Enriched reference ${ref.index}: ${ref.title.substring(0, 50)}...`);
          }
        }
      })
    );
  }
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'NerdOptimize AI Overview Tracker API'
  });
});

/**
 * Search endpoint - Fetches AI Overview from Google (direct scraping or SerpAPI)
 * Mode selection:
 * - USE_DIRECT_SCRAPING=true: Scrape Google directly (no API limits)
 * - USE_DIRECT_SCRAPING=false: Use SerpAPI (faster, more reliable)
 */
app.get('/api/search', async (req, res) => {
  const { q: query } = req.query;

  // Validate query parameter
  if (!query) {
    return res.status(400).json({
      error: 'Query parameter "q" is required',
      example: '/api/search?q=what+is+seo'
    });
  }

  try {
    console.log(`[${new Date().toISOString()}] Searching for: "${query}"`);
    console.log(`[Mode] Using ${USE_DIRECT_SCRAPING ? 'Direct Google Scraping' : 'SerpAPI'}`);

    let resultData;

    // Choose scraping method based on environment variable
    if (USE_DIRECT_SCRAPING) {
      // DIRECT GOOGLE SCRAPING (no API key needed)
      console.log('[Direct Scraping] Scraping Google Search directly...');
      resultData = await scrapeGoogleAIOverview(query);

      // Enrich references with full snippets
      if (resultData.ai_overview && resultData.ai_overview.references) {
        console.log('[Step 2] Enriching references with full snippets...');
        await enrichReferencesWithFullSnippets(resultData.ai_overview.references);
      }

      return res.json(resultData);
    }

    // SERPAPI METHOD (using official SerpAPI package)
    // Validate API key
    if (!SERPAPI_KEY) {
      return res.status(500).json({
        error: 'SerpAPI key not configured. Please set SERPAPI_KEY in .env file or enable USE_DIRECT_SCRAPING=true'
      });
    }

    // STEP 1: Initial request for AI Overview using SerpAPI package
    // According to SerpAPI docs: use no_cache: true to avoid expired page_tokens
    const searchParams = {
      engine: 'google',
      q: query,
      api_key: SERPAPI_KEY,
      no_cache: true, // CRITICAL: Prevents expired page_tokens
      location: 'Bangkok, Thailand',
      gl: 'th', // Country: Thailand
      hl: 'th'  // Language: Thai
    };

    console.log('[Step 1] Fetching initial AI Overview from SerpAPI...');
    let searchResponse;
    try {
      searchResponse = await getJson(searchParams);
    } catch (error) {
      console.error('[Error] SerpAPI request failed:', error);
      throw new Error(`SerpAPI request failed: ${error.message}`);
    }

    const overviewData = searchResponse.ai_overview;
    let overviewResult;

    // Check if AI Overview exists
    if (!overviewData) {
      console.log('[Result] No AI Overview found for this query');
      return res.json({ 
        message: 'No AI Overview found for this query',
        ai_overview: null,
        query: query
      });
    }

    // STEP 2: Check if we need to fetch full data using page_token
    // According to SerpAPI docs: page_tokens expire in ~4 minutes, must request immediately
    if (overviewData.page_token) {
      console.log('[Step 2] Found page_token, fetching full AI Overview immediately...');
      console.log('[Step 2] Page token:', overviewData.page_token.substring(0, 50) + '...');

      const overviewParams = {
        engine: 'google_ai_overview',
        api_key: SERPAPI_KEY,
        page_token: overviewData.page_token
      };

      try {
        const aiOverviewResponse = await getJson(overviewParams);
        console.log('[Result] Successfully fetched full AI Overview');
        console.log('[Result] Full response text_blocks count:', aiOverviewResponse.ai_overview?.text_blocks?.length || 0);
        console.log('[Result] Full response references count:', aiOverviewResponse.ai_overview?.references?.length || 0);
        overviewResult = aiOverviewResponse.ai_overview;

        // STEP 3: Enrich references with full snippets from webpages
        if (overviewResult && overviewResult.references) {
          console.log(`[Step 3] Enriching ${overviewResult.references.length} references with full snippets...`);
          await enrichReferencesWithFullSnippets(overviewResult.references);
        }

        // Log citation structure for debugging
        if (overviewResult && overviewResult.text_blocks) {
          const totalCitations = overviewResult.text_blocks.reduce((sum, block) => {
            return sum + (block.reference_indexes ? block.reference_indexes.length : 0);
          }, 0);
          console.log(`[Result] AI Overview has ${overviewResult.text_blocks.length} text blocks with ${totalCitations} total citations`);
        }

        // Return the full response structure (SerpAPI format is compatible with frontend)
        return res.json({
          ai_overview: overviewResult,
          query: query,
          search_metadata: searchResponse.search_metadata
        });
      } catch (error) {
        console.error('[Error] Failed to fetch full AI Overview:', error);
        console.warn('[Step 2] Falling back to initial response');
        
        // Fall back to initial data
        overviewResult = overviewData;
      }
    } else {
      // No page_token, use initial data
      console.log('[Result] Returning initial AI Overview (no page_token)');
      console.log('[Result] Initial text_blocks count:', overviewData.text_blocks?.length || 0);
      console.log('[Result] Initial references count:', overviewData.references?.length || 0);
      overviewResult = overviewData;
    }

    // STEP 3: Enrich references with full snippets
    if (overviewResult && overviewResult.references) {
      console.log(`[Step 3] Enriching ${overviewResult.references.length} references with full snippets...`);
      await enrichReferencesWithFullSnippets(overviewResult.references);
    }

    // Log citation structure and list item counts for debugging
    if (overviewResult && overviewResult.text_blocks) {
      const totalCitations = overviewResult.text_blocks.reduce((sum, block) => {
        return sum + (block.reference_indexes ? block.reference_indexes.length : 0);
      }, 0);

      // CRITICAL: Log list item counts to verify completeness
      const listBlocks = overviewResult.text_blocks.filter(b => b.type === 'list');
      console.log(`[Result] AI Overview has ${overviewResult.text_blocks.length} text blocks with ${totalCitations} total citations`);
      console.log(`[Result] Found ${listBlocks.length} list blocks`);
      listBlocks.forEach((block, idx) => {
        console.log(`[Result] List block ${idx}: ${block.list?.length || 0} items`);
      });
    }

    // Return the response structure (SerpAPI format is compatible with frontend)
    return res.json({
      ai_overview: overviewResult,
      query: query,
      search_metadata: searchResponse.search_metadata
    });

  } catch (error) {
    console.error('[Error]', error);
    console.error('[Error Stack]', error.stack);
    console.error('[Error Message]', error.message);
    
    // Determine error type and provide appropriate response
    if (error.message && (error.message.includes('fetch failed') || error.message.includes('network') || error.message.includes('ECONNREFUSED'))) {
      return res.status(503).json({ 
        error: 'Unable to connect to SerpAPI. Please check your internet connection.',
        details: error.message
      });
    }

    if (error.message && error.message.includes('401')) {
      return res.status(401).json({ 
        error: 'Invalid SerpAPI key. Please check your SERPAPI_KEY environment variable.',
        details: error.message
      });
    }

    // Check for JSON parsing errors
    if (error instanceof SyntaxError || error.message.includes('JSON')) {
      return res.status(500).json({ 
        error: 'Failed to parse response from SerpAPI',
        details: error.message
      });
    }

    // Generic error - return full error details for debugging
    return res.status(500).json({ 
      error: 'An error occurred while fetching AI Overview',
      details: error.message || 'Unknown error',
      type: error.constructor.name
    });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Endpoint not found',
    availableEndpoints: [
      'GET /health - Health check',
      'GET /api/search?q={query} - Search AI Overview'
    ]
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: err.message 
  });
});

// Start server
app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('🚀 NerdOptimize AI Overview Tracker API');
  console.log('='.repeat(50));
  console.log(`Server running on: http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`Search endpoint: http://localhost:${PORT}/api/search?q=your+query`);
  console.log(`API Key configured: ${SERPAPI_KEY ? '✓ Yes' : '✗ No (Please set SERPAPI_KEY in .env)'}`);
  console.log('='.repeat(50));
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('\nSIGINT signal received: closing HTTP server');
  process.exit(0);
});

