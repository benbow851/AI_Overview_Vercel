import React from 'react';

const Citations = ({ referenceIndexes, highlightedCitations, onCitationClick }) => {
  if (!referenceIndexes || referenceIndexes.length === 0) {
    return null;
  }

  const handleClick = (clickedIndex) => {
    if (onCitationClick) {
      // Pass the clicked index and all indexes in this paragraph
      onCitationClick(clickedIndex, referenceIndexes);
    } else {
      // Default behavior: scroll to reference
      const element = document.getElementById(`reference-${clickedIndex}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Highlight briefly
        element.classList.add('highlight-citation');
        setTimeout(() => {
          element.classList.remove('highlight-citation');
        }, 2000);
      }
    }
  };

  // Sort citations to display in order (like Google)
  const sortedIndexes = [...referenceIndexes].sort((a, b) => a - b);

  return (
    <sup className="inline align-baseline ml-1">
      {sortedIndexes.map((idx, i) => {
        const isThisHighlighted = highlightedCitations?.has(idx);
        // Convert to 1-based for display (Google uses 1-based)
        const displayNumber = idx + 1;
        return (
          <React.Fragment key={`${idx}-${i}`}>
            <button
              onClick={() => handleClick(idx)}
              className={`
                ${isThisHighlighted
                  ? 'bg-calming-blue text-white font-bold px-1.5 py-0.5 rounded shadow-lg transform scale-110 ring-2 ring-white'
                  : 'bg-calming-blue bg-opacity-90 text-white font-semibold px-1.5 py-0.5 hover:bg-opacity-100 hover:shadow-md'
                }
                cursor-pointer focus:outline-none focus:ring-2 focus:ring-calming-blue focus:ring-offset-1 rounded
                transition-all duration-200 ease-in-out
                active:scale-95 inline-block
                text-sm
              `}
              aria-label={`Reference ${displayNumber}`}
              title={isThisHighlighted ? 'Click to deselect' : `Click to view reference ${displayNumber}`}
              style={{ verticalAlign: 'super', fontSize: '0.8em' }}
            >
              {displayNumber}
            </button>
            {i < sortedIndexes.length - 1 && <span className="mx-1" />}
          </React.Fragment>
        );
      })}
    </sup>
  );
};

export default Citations;

