import React from 'react';

const CitationsSidebar = ({ references, highlightedCitations, onCitationClick }) => {
  if (!references || references.length === 0) {
    return null;
  }

  const handleCitationClick = (refIndex) => {
    // Find all paragraphs that reference this citation
    // This will be handled by the parent component
    if (onCitationClick) {
      onCitationClick(refIndex);
    }
  };

  return (
    <aside className="w-full lg:w-80 flex-shrink-0">
      <div className="sticky top-4">
        <div className="bg-smoky-cloud rounded-xl p-4 border border-smoky-cloud border-opacity-30">
          <h3 className="text-lg font-bold text-navy mb-4">
            Sources
          </h3>
          
          <div className="space-y-3 max-h-[calc(100vh-200px)] overflow-y-auto pr-2 custom-scrollbar">
            {references.map((ref) => {
              const isHighlighted = highlightedCitations?.has(ref.index);
              
              return (
                <div
                  key={ref.index}
                  className={`
                    bg-white rounded-lg p-3 border-2 transition-all duration-300 cursor-pointer
                    ${isHighlighted 
                      ? 'border-calming-blue border-4 shadow-lg ring-2 ring-calming-blue ring-opacity-30' 
                      : 'border-transparent hover:border-calming-blue hover:shadow-md'
                    }
                  `}
                  onClick={() => handleCitationClick(ref.index)}
                  onMouseEnter={() => {
                    // Scroll to main reference card when hovering
                    const mainRef = document.getElementById(`reference-${ref.index}`);
                    if (mainRef && isHighlighted) {
                      mainRef.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                  }}
                  id={`sidebar-reference-${ref.index}`}
                >
                  {/* Reference Number Badge and Title */}
                  <div className="flex items-start space-x-2 mb-2">
                    <div className="flex-shrink-0 w-6 h-6 bg-calming-blue text-white rounded-full flex items-center justify-center font-bold text-xs">
                      {ref.index + 1}
                    </div>
                    <h4 className={`
                      text-sm font-semibold mb-1 leading-tight flex-1
                      ${isHighlighted ? 'text-calming-blue' : 'text-navy'}
                    `}>
                      {ref.title}
                    </h4>
                  </div>

                  {/* Source Domain */}
                  {ref.source && (
                    <p className="text-xs text-calming-blue mb-2">
                      {ref.source}
                    </p>
                  )}

                  {/* Snippet - Full text, NO TRUNCATION */}
                  {ref.snippet && (
                    <div className="mt-1">
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {ref.snippet}
                      </p>
                    </div>
                  )}

                  {/* Link indicator - clickable */}
                  <a
                    href={ref.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="mt-2 flex items-center text-xs text-calming-blue opacity-70 hover:opacity-100 hover:underline transition-opacity"
                  >
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    <span>View source</span>
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default CitationsSidebar;

