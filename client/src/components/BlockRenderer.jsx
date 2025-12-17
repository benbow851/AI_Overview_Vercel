import React from 'react';
import Citations from './Citations';
import InlineText from './InlineText';

const BlockRenderer = ({ blocks, highlightedCitations, onCitationClick }) => {
  if (!blocks || blocks.length === 0) {
    return null;
  }

  const renderBlock = (block, index) => {
    switch (block.type) {
      case 'paragraph':
        return (
          <div key={index} className="text-smoky-cloud leading-relaxed mb-4">
            {/* Main paragraph text with inline citations */}
            {block.snippet && (
              <p>
                <InlineText
                  text={block.snippet}
                  referenceIndexes={block.reference_indexes}
                  highlightedCitations={highlightedCitations}
                  onCitationClick={onCitationClick}
                />
              </p>
            )}

            {/* Handle highlighted words if present */}
            {block.snippet_highlighted_words && block.snippet_highlighted_words.length > 0 && (
              <div className="mt-2 text-sm text-calming-blue italic">
                Key terms: {block.snippet_highlighted_words.join(', ')}
              </div>
            )}

            {/* Handle embedded video if present */}
            {block.video && (
              <div className="mt-3 p-3 bg-smoky-cloud bg-opacity-10 rounded-lg">
                <p className="text-sm text-calming-blue mb-1">📹 Video: {block.video.title}</p>
                {block.video.link && (
                  <a href={block.video.link} target="_blank" rel="noopener noreferrer" className="text-xs text-smoky-cloud hover:underline">
                    Watch on {block.video.platform || 'external site'}
                  </a>
                )}
              </div>
            )}
          </div>
        );

      case 'heading':
        return (
          <h3 key={index} className="text-xl font-semibold text-calming-blue mt-6 mb-3">
            {block.snippet}
          </h3>
        );

      case 'list':
        if (!block.list || block.list.length === 0) {
          return null;
        }

        return (
          <div key={index} className="mb-4">
            <ul className="list-disc list-inside space-y-3 ml-4 text-smoky-cloud">
              {block.list.map((item, i) => {
                // Handle nested text_blocks inside list items (complex structure)
                // Example: { text_blocks: [{ type: "heading", ... }, { type: "paragraph", ... }] }
                if (item.text_blocks && Array.isArray(item.text_blocks)) {
                  return (
                    <li key={i} className="leading-relaxed list-none">
                      <div className="ml-0">
                        {/* Recursively render nested text_blocks */}
                        {item.text_blocks.map((nestedBlock, nestedIndex) =>
                          renderBlock(nestedBlock, `${index}-${i}-${nestedIndex}`)
                        )}
                      </div>
                    </li>
                  );
                }

                // Handle simple list items with snippet (simple structure)
                // Example: { title: "...", snippet: "...", reference_indexes: [1, 2] }
                return (
                  <li key={i} className="leading-relaxed">
                    {item.title && <strong className="text-calming-blue">{item.title}: </strong>}
                    <InlineText
                      text={item.snippet}
                      referenceIndexes={item.reference_indexes}
                      highlightedCitations={highlightedCitations}
                      onCitationClick={onCitationClick}
                    />
                  </li>
                );
              })}
            </ul>

            {/* Display citations for the entire list (if present at list level) */}
            {block.reference_indexes && block.reference_indexes.length > 0 && (
              <div className="ml-4 mt-2">
                <Citations
                  referenceIndexes={block.reference_indexes}
                  highlightedCitations={highlightedCitations}
                  onCitationClick={onCitationClick}
                />
              </div>
            )}
          </div>
        );

      case 'table':
        if (!block.table || !block.table.rows) {
          return null;
        }
        return (
          <div key={index} className="overflow-x-auto mb-4">
            <table className="min-w-full border-collapse border border-smoky-cloud border-opacity-30 rounded-lg">
              <thead>
                {block.table.header && (
                  <tr className="bg-smoky-cloud bg-opacity-20">
                    {block.table.header.map((header, i) => (
                      <th key={i} className="border border-smoky-cloud border-opacity-30 px-4 py-2 text-left text-calming-blue font-semibold">
                        {header}
                      </th>
                    ))}
                  </tr>
                )}
              </thead>
              <tbody>
                {block.table.rows.map((row, i) => (
                  <tr key={i} className="border-b border-smoky-cloud border-opacity-20">
                    {row.map((cell, j) => (
                      <td key={j} className="border border-smoky-cloud border-opacity-20 px-4 py-2 text-smoky-cloud">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'code':
        return (
          <pre key={index} className="bg-smoky-cloud bg-opacity-10 p-4 rounded-lg overflow-x-auto mb-4">
            <code className="text-smoky-cloud text-sm font-mono">
              {block.snippet || block.code}
            </code>
          </pre>
        );

      default:
        // Fallback for unknown block types
        return (
          <div key={index} className="text-smoky-cloud mb-4">
            {block.snippet && <p>{block.snippet}</p>}
            {block.reference_indexes && block.reference_indexes.length > 0 && (
              <Citations 
                referenceIndexes={block.reference_indexes}
                highlightedCitations={highlightedCitations}
                onCitationClick={onCitationClick}
              />
            )}
          </div>
        );
    }
  };

  return (
    <div className="space-y-4">
      {blocks.map((block, index) => renderBlock(block, index))}
    </div>
  );
};

export default BlockRenderer;

