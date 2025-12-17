import React from 'react';
import Citations from './Citations';

/**
 * InlineText - Renders text with inline citations at their correct positions
 *
 * Parses text that may contain citation markers and renders them inline,
 * matching Google's AI Overview display style.
 *
 * If no markers found in text, displays citations at the end using reference_indexes.
 */
const InlineText = ({ text, referenceIndexes, highlightedCitations, onCitationClick }) => {
  if (!text) return null;

  // If no citations at all, just return plain text
  if (!referenceIndexes || referenceIndexes.length === 0) {
    return <span>{text}</span>;
  }

  // Parse text to find citation positions
  // SerpAPI may include markers like [1], [2], [1,2,3] or just provide reference_indexes
  const citationPattern = /\[(\d+(?:,\s*\d+)*)\]/g;
  const parts = [];
  let lastIndex = 0;

  // Find all citation markers in the text
  const matches = [];
  let match;
  while ((match = citationPattern.exec(text)) !== null) {
    const citationNumbers = match[1].split(',').map(n => parseInt(n.trim()) - 1); // Convert to 0-based
    matches.push({
      index: match.index,
      length: match[0].length,
      citations: citationNumbers
    });
  }

  // IMPORTANT: If no citation markers found in text, show citations at the end
  // This is the most common case with SerpAPI - reference_indexes exist but no [1] markers in text
  if (matches.length === 0) {
    return (
      <>
        <span>{text}</span>
        {' '}
        <Citations
          referenceIndexes={referenceIndexes}
          highlightedCitations={highlightedCitations}
          onCitationClick={onCitationClick}
        />
      </>
    );
  }

  // Build text with inline citations
  matches.forEach((match, i) => {
    // Add text before this citation
    if (match.index > lastIndex) {
      parts.push(
        <span key={`text-${i}`}>
          {text.substring(lastIndex, match.index)}
        </span>
      );
    }

    // Add the citation
    parts.push(
      <Citations
        key={`citation-${i}`}
        referenceIndexes={match.citations}
        highlightedCitations={highlightedCitations}
        onCitationClick={onCitationClick}
      />
    );

    lastIndex = match.index + match.length;
  });

  // Add remaining text after last citation
  if (lastIndex < text.length) {
    parts.push(
      <span key="text-end">
        {text.substring(lastIndex)}
      </span>
    );
  }

  return <>{parts}</>;
};

export default InlineText;
