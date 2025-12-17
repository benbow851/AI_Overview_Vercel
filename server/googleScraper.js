import puppeteer from 'puppeteer';
import * as cheerio from 'cheerio';

/**
 * Scrape Google AI Overview directly from Google Search
 * @param {string} query - Search query
 * @returns {Promise<Object>} - AI Overview data in SerpAPI-compatible format
 */
export async function scrapeGoogleAIOverview(query) {
  let browser;

  try {
    console.log(`[Google Scraper] Launching browser for query: "${query}"`);

    // Launch browser with options to avoid detection and set Thailand locale
    browser = await puppeteer.launch({
      headless: 'new',
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-blink-features=AutomationControlled',
        '--disable-dev-shm-usage',
        '--lang=th-TH,th',
        '--accept-lang=th-TH,th;q=0.9'
      ]
    });

    const page = await browser.newPage();

    // Set viewport and user agent
    await page.setViewport({ width: 1920, height: 1080 });
    await page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

    // Set extra headers for Thailand/Thai language
    await page.setExtraHTTPHeaders({
      'Accept-Language': 'th-TH,th;q=0.9,en-US;q=0.8,en;q=0.7',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8'
    });
    
    // Set geolocation to Bangkok, Thailand
    await page.setGeolocation({ latitude: 13.7563, longitude: 100.5018 }); // Bangkok coordinates

    // Navigate to Google Search with Bangkok, Thailand location and Thai language
    // uule parameter: w+CAIQICIIQmFuZ2tvayw = Bangkok, Thailand
    const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}&gl=th&hl=th&uule=w+CAIQICIIQmFuZ2tvayw`;
    console.log(`[Google Scraper] Navigating to: ${searchUrl}`);
    console.log(`[Google Scraper] Location: Bangkok, Thailand | Language: Thai`);

    await page.goto(searchUrl, {
      waitUntil: 'networkidle2',
      timeout: 30000
    });

    // Wait for AI Overview to load - try multiple selectors
    try {
      await page.waitForSelector('[data-attrid="SGExperience"], [data-attrid="AIOverview"], [jsname="ykcVHc"], .ai-overview, sup', {
        timeout: 15000
      });
      console.log('[Google Scraper] AI Overview container detected');
    } catch (e) {
      console.log('[Google Scraper] Waiting for AI Overview...');
    }

    // Wait for citations to fully render - Google loads them dynamically
    try {
      await page.waitForSelector('sup', { timeout: 5000 });
      console.log('[Google Scraper] Citations (sup elements) detected');
    } catch (e) {
      console.log('[Google Scraper] No sup elements found, continuing...');
    }

    // Wait additional time for JavaScript to fully render ALL citations
    // Google loads citations asynchronously, so we need extra wait time
    await page.waitForTimeout(8000);
    
    // Scroll to ensure all content is loaded
    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight / 3);
    });
    await page.waitForTimeout(2000);
    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight / 2);
    });
    await page.waitForTimeout(2000);

    // Take screenshot for debugging
    await page.screenshot({ path: 'debug-google-search.png', fullPage: true });
    console.log('[Google Scraper] Screenshot saved to debug-google-search.png');

    // Check if AI Overview exists with more comprehensive selectors
    const aiOverviewInfo = await page.evaluate(() => {
      // Comprehensive list of Google's AI Overview selectors
      const selectors = [
        // Main AI Overview containers
        '[data-attrid="SGExperience"]',
        '[data-attrid="AIOverview"]',
        '[jsname="ykcVHc"]',
        '[jsname="UjBGL"]',
        '[jsname="TETXfe"]',
        // Class-based selectors
        '.ai-overview',
        '.kp-blk',
        '.xpdopen',
        '.c2xzTb',
        '.V3FYCf',
        '.LEwnzc',
        // Data attributes
        '[data-hveid][data-ved]',
        // Structure-based
        'div[data-async-context]',
        'div.kCrYT',
        'block-component',
        'div[jscontroller]'
      ];

      for (const selector of selectors) {
        const element = document.querySelector(selector);
        if (element) {
          const text = element.innerText || '';
          // Check if it looks like an AI Overview (has substantial text)
          if (text.length > 100) {
            console.log(`Found AI Overview with selector: ${selector}`);
            return { found: true, selector: selector, textPreview: text.substring(0, 200) };
          }
        }
      }

      // Last resort: look for any large text block that might be AI Overview
      const allDivs = document.querySelectorAll('div');
      for (const div of allDivs) {
        const text = div.innerText || '';
        if (text.length > 500 && text.length < 5000) {
          // Likely an AI Overview
          const hasLinks = div.querySelectorAll('a[href]').length > 3;
          if (hasLinks) {
            return { found: true, selector: 'fallback', textPreview: text.substring(0, 200) };
          }
        }
      }

      return { found: false, selector: null, debug: 'No AI Overview detected' };
    });

    console.log('[Google Scraper] AI Overview detection:', aiOverviewInfo);

    const hasAIOverview = aiOverviewInfo.found;

    if (!hasAIOverview) {
      console.log('[Google Scraper] No AI Overview found for this query');
      return {
        ai_overview: null,
        query: query,
        scraped_from: 'google-direct'
      };
    }

    // Extract AI Overview data
    const aiOverviewData = await page.evaluate(() => {
      // Find AI Overview container - more comprehensive search
      const containerSelectors = [
        '[data-attrid="SGExperience"]',
        '[data-attrid="AIOverview"]',
        '.ai-overview',
        '[jsname="ykcVHc"]',
        '[jsname="UjBGL"]',
        '[jsname="TETXfe"]',
        'div[data-async-context*="overview"]',
        'div[data-ved][data-hveid]',
        '.kp-blk',
        '.xpdopen',
        '.V3FYCf'
      ];

      let container = null;
      for (const selector of containerSelectors) {
        const elements = document.querySelectorAll(selector);
        for (const el of elements) {
          const text = el.innerText || '';
          // Check if it has substantial content (likely AI Overview)
          if (text.length > 200) {
            container = el;
            break;
          }
        }
        if (container) break;
      }

      // Fallback: find by structure (large text block with citations)
      if (!container) {
        const allDivs = Array.from(document.querySelectorAll('div'));
        for (const div of allDivs) {
          const text = div.innerText || '';
          const hasCitations = div.querySelectorAll('a[href*="http"], sup, [data-citation]').length > 2;
          if (text.length > 300 && text.length < 10000 && hasCitations) {
            container = div;
            break;
          }
        }
      }

      if (!container) return null;

      // Extract text blocks - comprehensive citation extraction
      const textBlocks = [];
      
      // Function to extract ALL citation numbers - COMPREHENSIVE EXTRACTION
      // This function uses EVERY possible method to ensure NO citations are missed
      function extractAllCitations(element) {
        const citations = [];
        const seen = new Set();
        
        // Get both HTML and text for comprehensive analysis
        const elementHTML = element.innerHTML || '';
        const elementText = element.innerText || element.textContent || '';
        const elementOuterHTML = element.outerHTML || '';
        
        // METHOD 1: Find all <sup> elements (Google's primary citation method)
        const supElements = element.querySelectorAll('sup');
        supElements.forEach(sup => {
          // Check innerText, textContent, and innerHTML
          const text = sup.innerText?.trim() || sup.textContent?.trim() || '';
          const html = sup.innerHTML?.trim() || '';
          const allText = text + ' ' + html;
          
          // Extract ALL numbers from superscript
          const matches = allText.match(/\d+/g);
          if (matches) {
            matches.forEach(match => {
              const num = parseInt(match) - 1; // Convert to 0-based
              if (num >= 0 && num < 50 && !seen.has(num)) {
                citations.push(num);
                seen.add(num);
              }
            });
          }
        });
        
        // METHOD 2: Find citations in text as [1] [2] [3] pattern (CRITICAL - Google shows this)
        const inlineCitations = elementText.match(/\[(\d+)\]/g);
        if (inlineCitations) {
          inlineCitations.forEach(cite => {
            const numMatch = cite.match(/\d+/);
            if (numMatch) {
              const num = parseInt(numMatch[0]) - 1; // Convert to 0-based
              if (num >= 0 && num < 50 && !seen.has(num)) {
                citations.push(num);
                seen.add(num);
              }
            }
          });
        }
        
        // METHOD 3: Parse HTML directly for <sup> tags
        const supHtmlMatches = elementHTML.matchAll(/<sup[^>]*>(\d+)<\/sup>/gi);
        for (const match of supHtmlMatches) {
          const num = parseInt(match[1]) - 1;
          if (num >= 0 && num < 50 && !seen.has(num)) {
            citations.push(num);
            seen.add(num);
          }
        }
        
        // METHOD 4: Find clickable citation links
        const citationLinks = element.querySelectorAll('a[href]');
        citationLinks.forEach(link => {
          const text = link.innerText?.trim() || link.textContent?.trim() || '';
          const href = link.getAttribute('href') || '';
          
          // Check link text for citation numbers
          const textMatches = text.match(/\[?(\d+)\]?/g);
          if (textMatches) {
            textMatches.forEach(match => {
              const numMatch = match.match(/\d+/);
              if (numMatch) {
                const num = parseInt(numMatch[0]) - 1;
                if (num >= 0 && num < 50 && !seen.has(num)) {
                  citations.push(num);
                  seen.add(num);
                }
              }
            });
          }
          
          // Check href for citation references
          const hrefMatches = href.match(/citation[=:](\d+)|ref[=:](\d+)|#ref(\d+)/i);
          if (hrefMatches) {
            const num = parseInt(hrefMatches[1] || hrefMatches[2] || hrefMatches[3]) - 1;
            if (num >= 0 && num < 50 && !seen.has(num)) {
              citations.push(num);
              seen.add(num);
            }
          }
        });
        
        // METHOD 5: Check data attributes (Google uses these)
        const dataElements = element.querySelectorAll('[data-citation], [data-ved], [jsname], [data-hveid]');
        dataElements.forEach(el => {
          const citationAttr = el.getAttribute('data-citation');
          const jsname = el.getAttribute('jsname') || '';
          const dataVed = el.getAttribute('data-ved') || '';
          
          if (citationAttr) {
            const num = parseInt(citationAttr) - 1;
            if (num >= 0 && num < 50 && !seen.has(num)) {
              citations.push(num);
              seen.add(num);
            }
          }
          
          // Check jsname for citation patterns
          if (jsname.includes('citation') || jsname.includes('ref')) {
            const numMatch = jsname.match(/(\d+)/);
            if (numMatch) {
              const num = parseInt(numMatch[1]) - 1;
              if (num >= 0 && num < 50 && !seen.has(num)) {
                citations.push(num);
                seen.add(num);
              }
            }
          }
        });
        
        // METHOD 6: Check parent element for citations (citations might be in parent)
        let parent = element.parentElement;
        let depth = 0;
        while (parent && depth < 2) {
          const parentSup = parent.querySelectorAll('sup');
          parentSup.forEach(sup => {
            const text = sup.innerText?.trim() || sup.textContent?.trim() || '';
            const matches = text.match(/\d+/g);
            if (matches) {
              matches.forEach(match => {
                const num = parseInt(match) - 1;
                if (num >= 0 && num < 50 && !seen.has(num)) {
                  citations.push(num);
                  seen.add(num);
                }
              });
            }
          });
          
          // Also check parent's text for [1] [2] pattern
          const parentText = parent.innerText || '';
          const parentCitations = parentText.match(/\[(\d+)\]/g);
          if (parentCitations) {
            parentCitations.forEach(cite => {
              const numMatch = cite.match(/\d+/);
              if (numMatch) {
                const num = parseInt(numMatch[0]) - 1;
                if (num >= 0 && num < 50 && !seen.has(num)) {
                  citations.push(num);
                  seen.add(num);
                }
              }
            });
          }
          
          parent = parent.parentElement;
          depth++;
        }
        
        // METHOD 7: Check sibling elements (citations might be in adjacent elements)
        let sibling = element.nextElementSibling;
        let siblingCount = 0;
        while (sibling && siblingCount < 2) {
          const siblingSup = sibling.querySelectorAll('sup');
          siblingSup.forEach(sup => {
            const text = sup.innerText?.trim() || '';
            const matches = text.match(/\d+/g);
            if (matches) {
              matches.forEach(match => {
                const num = parseInt(match) - 1;
                if (num >= 0 && num < 50 && !seen.has(num)) {
                  citations.push(num);
                  seen.add(num);
                }
              });
            }
          });
          sibling = sibling.nextElementSibling;
          siblingCount++;
        }
        
        // METHOD 8: Final pass - extract from outerHTML (most comprehensive)
        const outerHtmlMatches = elementOuterHTML.matchAll(/<sup[^>]*>(\d+)<\/sup>/gi);
        for (const match of outerHtmlMatches) {
          const num = parseInt(match[1]) - 1;
          if (num >= 0 && num < 50 && !seen.has(num)) {
            citations.push(num);
            seen.add(num);
          }
        }
        
        // METHOD 9: Extract all [number] patterns from outerHTML
        const outerHtmlCitations = elementOuterHTML.match(/\[(\d+)\]/g);
        if (outerHtmlCitations) {
          outerHtmlCitations.forEach(cite => {
            const numMatch = cite.match(/\d+/);
            if (numMatch) {
              const num = parseInt(numMatch[0]) - 1;
              if (num >= 0 && num < 50 && !seen.has(num)) {
                citations.push(num);
                seen.add(num);
              }
            }
          });
        }
        
        return citations.sort((a, b) => a - b); // Sort ascending
      }
      
      // Get all text blocks - process by structure
      // CRITICAL: Process each paragraph as a COMPLETE UNIT to capture ALL its citations
      // Google structures: <p>text content <sup>1</sup> <sup>2</sup> <sup>3</sup></p>
      // We need to process the entire <p> element, not individual spans inside it
      
      // First, find all top-level paragraphs and headings
      const topLevelParagraphs = [];
      const allParagraphs = container.querySelectorAll('p');
      allParagraphs.forEach(p => {
        // Only process if it's a top-level paragraph (not nested inside another p)
        if (p.closest('p') === p || p.closest('p') === null) {
          topLevelParagraphs.push(p);
        }
      });
      
      // Process each paragraph as a complete unit
      topLevelParagraphs.forEach((paragraph) => {
        const text = paragraph.innerText?.trim() || paragraph.textContent?.trim();
        if (!text || text.length < 10) return;

        // Extract ALL citations from the ENTIRE paragraph element
        const paragraphCitations = extractAllCitations(paragraph);
        
        // Clean text (remove citation markers)
        const cleanText = text.replace(/\[\d+\]/g, '').trim();
        
        if (cleanText.length > 10) {
          textBlocks.push({
            type: 'paragraph',
            snippet: cleanText,
            reference_indexes: paragraphCitations.length > 0 ? paragraphCitations.sort((a, b) => a - b) : undefined
          });
        }
      });
      
      // Process headings
      const headings = container.querySelectorAll('h2, h3, h4');
      headings.forEach((heading) => {
        const text = heading.innerText?.trim() || heading.textContent?.trim();
        if (!text || text.length < 3) return;
        
        const headingCitations = extractAllCitations(heading);
        textBlocks.push({
          type: 'heading',
          snippet: text.replace(/\[\d+\]/g, '').trim(),
          reference_indexes: headingCitations.length > 0 ? headingCitations.sort((a, b) => a - b) : undefined
        });
      });
      
      // Process list items
      const listItems = container.querySelectorAll('li');
      const listGroups = [];
      let currentList = [];
      
      listItems.forEach((li) => {
        const text = li.innerText?.trim() || li.textContent?.trim();
        if (!text || text.length < 5) return;
        
        const itemCitations = extractAllCitations(li);
        const cleanText = text.replace(/\[\d+\]/g, '').trim();
        
        currentList.push({
          snippet: cleanText,
          reference_indexes: itemCitations.length > 0 ? itemCitations.sort((a, b) => a - b) : undefined
        });
        
        // Check if next sibling is not a list item (end of list)
        const nextSibling = li.nextElementSibling;
        if (!nextSibling || nextSibling.tagName !== 'LI') {
          if (currentList.length > 0) {
            listGroups.push(currentList);
            currentList = [];
          }
        }
      });
      
      // Add any remaining list
      if (currentList.length > 0) {
        listGroups.push(currentList);
      }
      
      // Add list blocks
      listGroups.forEach(list => {
        textBlocks.push({
          type: 'list',
          list: list
        });
      });


      // Debug: Log citation extraction for verification
      console.log(`[Extraction] Found ${textBlocks.length} text blocks`);
      let totalCitations = 0;
      textBlocks.forEach((block, idx) => {
        if (block.reference_indexes && block.reference_indexes.length > 0) {
          totalCitations += block.reference_indexes.length;
          const citeStr = block.reference_indexes.map(c => c + 1).join(', '); // Show 1-based for readability
          console.log(`[Extraction] Block ${idx} (${block.type}) has ${block.reference_indexes.length} citations: [${citeStr}]`);
        }
      });
      console.log(`[Extraction] Total citations found across all blocks: ${totalCitations}`);

      // Extract references/sources - improved extraction
      const references = [];
      const sourceLinks = container.querySelectorAll('a[href*="http"]');
      const citationMap = new Map(); // Map citation numbers to links

      // First pass: find all citation numbers and their associated links
      const citationElements = container.querySelectorAll('sup, a[href*="http"], [data-citation]');
      citationElements.forEach(element => {
        const text = element.innerText?.trim();
        const citeMatch = text?.match(/\[?(\d+)\]?/);
        if (citeMatch) {
          const citeNum = parseInt(citeMatch[1]) - 1; // Convert to 0-based
          // Find the closest link
          const link = element.closest('a[href*="http"]') || element.querySelector('a[href*="http"]');
          if (link && link.href) {
            citationMap.set(citeNum, link);
          }
        }
      });

      // Second pass: extract reference details
      sourceLinks.forEach((link, index) => {
        const url = link.href;
        if (!url || url.includes('google.com/search') || url.includes('google.com/url')) return;

        // Find citation number for this link
        let citationNum = index;
        for (const [num, mappedLink] of citationMap.entries()) {
          if (mappedLink === link) {
            citationNum = num;
            break;
          }
        }

        // Get title - try multiple methods
        let title = link.innerText?.trim() || 
                   link.getAttribute('aria-label') || 
                   link.getAttribute('title') ||
                   link.textContent?.trim() ||
                   '';
        
        // If no title, try to get from parent
        if (!title || title.length < 5) {
          const parent = link.parentElement;
          if (parent) {
            title = parent.innerText?.trim() || parent.textContent?.trim() || '';
            // Remove citation numbers from title
            title = title.replace(/\[\d+\]/g, '').trim();
          }
        }

        // Extract domain as source
        let source = '';
        try {
          const urlObj = new URL(url);
          source = urlObj.hostname.replace('www.', '');
        } catch (e) {
          source = '';
        }

        // Extract snippet from URL text fragment if available
        let snippet = '';
        if (url.includes('#:~:text=')) {
          try {
            const textFragment = url.match(/#:~:text=([^&]*)/)?.[1];
            if (textFragment) {
              snippet = decodeURIComponent(textFragment).replace(/,/g, ' ').substring(0, 200);
            }
          } catch (e) {
            // Ignore
          }
        }

        references.push({
          index: citationNum,
          title: title || `Reference ${citationNum + 1}`,
          link: url,
          source: source,
          snippet: snippet // Will be enriched further from webpage if needed
        });
      });

      // Remove duplicates and sort by citation number
      const uniqueRefs = [];
      const seenUrls = new Set();

      references.forEach(ref => {
        if (!seenUrls.has(ref.link)) {
          seenUrls.add(ref.link);
          uniqueRefs.push(ref);
        }
      });

      uniqueRefs.sort((a, b) => a.index - b.index);

      return {
        text_blocks: textBlocks,
        references: uniqueRefs
      };
    });

    await browser.close();

    if (!aiOverviewData || !aiOverviewData.text_blocks) {
      console.log('[Google Scraper] Failed to extract AI Overview data');
      return {
        ai_overview: null,
        query: query,
        scraped_from: 'google-direct'
      };
    }

    console.log(`[Google Scraper] Successfully extracted AI Overview with ${aiOverviewData.text_blocks.length} text blocks and ${aiOverviewData.references?.length || 0} references`);

    return {
      ai_overview: aiOverviewData,
      query: query,
      scraped_from: 'google-direct',
      search_metadata: {
        status: 'Success',
        created_at: new Date().toISOString()
      }
    };

  } catch (error) {
    console.error('[Google Scraper] Error:', error.message);
    if (browser) {
      await browser.close();
    }
    throw error;
  }
}
