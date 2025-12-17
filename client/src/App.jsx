import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import SearchForm from './components/SearchForm'
import BlockRenderer from './components/BlockRenderer'
import References from './components/References'

function App() {
  // State management
  const [query, setQuery] = useState('')
  const [overview, setOverview] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [highlightedCitations, setHighlightedCitations] = useState(new Set())


  // Handle citation click - highlight all citations in the same paragraph
  const handleCitationClick = (clickedIndex, allIndexesInParagraph) => {
    // Create a set of all citation indexes in this paragraph
    const citationSet = new Set(allIndexesInParagraph)
    
    // If the same paragraph is already highlighted, deselect it
    // Otherwise, highlight this paragraph's citations
    const isAlreadyHighlighted = highlightedCitations.size === citationSet.size &&
      allIndexesInParagraph.every(idx => highlightedCitations.has(idx))
    
    if (isAlreadyHighlighted) {
      // Deselect - clear highlights
      setHighlightedCitations(new Set())
    } else {
      // Highlight all citations in this paragraph
      setHighlightedCitations(citationSet)
      
      // Scroll to the first reference with smooth animation
      setTimeout(() => {
        const element = document.getElementById(`reference-${clickedIndex}`)
        if (element) {
          // Scroll with offset to account for header
          const yOffset = -20
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
          window.scrollTo({ top: y, behavior: 'smooth' })
          
          // Add a brief pulse animation for better UX feedback
          element.style.animation = 'pulseHighlight 0.6s ease-in-out'
          setTimeout(() => {
            element.style.animation = ''
          }, 600)
        }
      }, 100) // Small delay to ensure state update is reflected
    }
  }

  // Handle search submission
  const handleSearch = async (e) => {
    e.preventDefault()
    
    // Validate query
    if (!query.trim()) {
      setError('Please enter a search query')
      return
    }

    setIsLoading(true)
    setError(null)
    setOverview(null)

    try {
      // Fetch AI Overview from our server
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()

      // Check if AI Overview exists in response
      if (data.ai_overview && data.ai_overview.text_blocks) {
        setOverview(data.ai_overview)
      } else {
        setError('No AI Overview found for this query. Try a different search term.')
      }
    } catch (err) {
      console.error('Search error:', err)
      setError('Failed to fetch AI Overview. Please check your connection and try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="app-container" style={{ minHeight: '100vh', backgroundColor: '#1d252d' }}>
      {/* Header Component */}
      <Header />

      {/* Main Content */}
      <main className="main-content">
        {/* Search Section */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-calming-blue mb-3">
              Track AI Overviews
            </h1>
            <p className="text-smoky-cloud text-lg">
              Search for any query and see Google's AI Overview response with references
            </p>
          </div>

          {/* Search Form */}
          <SearchForm 
            query={query}
            setQuery={setQuery}
            onSubmit={handleSearch}
            isLoading={isLoading}
          />

          {/* Error Display */}
          {error && (
            <div className="mt-4 error-state fade-in">
              <p className="font-medium">{error}</p>
            </div>
          )}
        </div>

        {/* Results Section */}
        {overview && (
          <div className="fade-in">
            {/* AI Overview Content */}
            <section className="bg-navy rounded-xl p-6 border border-smoky-cloud border-opacity-20">
              <h2 className="text-2xl font-bold text-calming-blue mb-6">
                AI Overview
              </h2>

              {/* Text Blocks */}
              {overview.text_blocks && (
                <BlockRenderer
                  blocks={overview.text_blocks}
                  highlightedCitations={highlightedCitations}
                  onCitationClick={handleCitationClick}
                />
              )}
            </section>

            {/* References Section - Full width at bottom */}
            {overview.references && overview.references.length > 0 && (
              <div className="mt-8">
                <References
                  references={overview.references}
                  highlightedCitations={highlightedCitations}
                />
              </div>
            )}
          </div>
        )}

        {/* Empty State */}
        {!overview && !isLoading && !error && (
          <div className="empty-state">
            <svg className="w-20 h-20 mx-auto mb-4 text-smoky-cloud opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <p className="text-xl mb-2">No searches yet</p>
            <p>Enter a query above to view AI Overviews</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-navy border-t border-smoky-cloud border-opacity-20 mt-16 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-smoky-cloud text-sm">
          <p>&copy; {new Date().getFullYear()} NerdOptimize. AI Overview Tracker - Internal Tool</p>
        </div>
      </footer>
    </div>
  )
}

export default App

