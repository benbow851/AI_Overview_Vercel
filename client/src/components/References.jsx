import React, { useState } from 'react';

const References = ({ references, highlightedCitations }) => {
  const [copiedIndex, setCopiedIndex] = useState(null);

  if (!references || references.length === 0) {
    return null;
  }

  const handleCopy = async (ref, index) => {
    // Build the text to copy
    const textToCopy = `${ref.title}\n\n${ref.snippet}\n\nSource: ${ref.source}\nURL: ${ref.link}`;

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedIndex(index);

      // Reset the copied state after 2 seconds
      setTimeout(() => {
        setCopiedIndex(null);
      }, 2000);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  return (
    <section className="bg-smoky-cloud rounded-xl p-6 mt-8">
      <h2 className="text-2xl font-bold text-navy mb-6">
        Referenced Sources ({references.length})
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" style={{ position: 'relative' }}>
        {references.map((ref) => (
          <div
            key={ref.index}
            className={`bg-white rounded-lg p-4 border-2 transition-all duration-300 shadow-sm hover:shadow-md relative ${
              highlightedCitations?.has(ref.index)
                ? 'border-calming-blue border-4 shadow-xl ring-4 ring-calming-blue ring-opacity-30 transform scale-[1.02] z-10'
                : 'border-transparent hover:border-calming-blue'
            }`}
            id={`reference-${ref.index}`}
            style={{
              maxHeight: 'none',
              overflow: 'visible',
              minHeight: 'auto'
            }}
          >
            {/* Reference Number Badge, Title, and Copy Button */}
            <div className="flex items-start space-x-3 mb-3">
              <div className="flex-shrink-0 w-8 h-8 bg-calming-blue text-white rounded-full flex items-center justify-center font-bold text-sm">
                {ref.index + 1}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-navy font-semibold mb-1">
                  {ref.title}
                </h3>
              </div>
              {/* Copy Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleCopy(ref, ref.index);
                }}
                className="flex-shrink-0 p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200 group relative"
                title="Copy reference text"
                aria-label="Copy reference text"
              >
                {copiedIndex === ref.index ? (
                  // Checkmark icon when copied
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  // Copy icon
                  <svg className="w-5 h-5 text-gray-500 group-hover:text-calming-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                )}
                {/* Tooltip */}
                {copiedIndex === ref.index && (
                  <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-green-600 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    Copied!
                  </span>
                )}
              </button>
            </div>
            
            {/* Source */}
            {ref.source && (
              <p className="text-calming-blue text-sm mb-2">
                {ref.source}
              </p>
            )}
            
            {/* Snippet - Full text from backend enrichment */}
            {ref.snippet && (
              <div className="mt-2 mb-2">
                <p className="text-gray-600 text-sm leading-relaxed">
                  {ref.snippet}
                </p>
              </div>
            )}

            {/* External Link */}
            <a
              href={ref.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center text-calming-blue text-sm hover:underline"
              onClick={(e) => e.stopPropagation()}
            >
              <span>View source</span>
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default References;

