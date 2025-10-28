
import React from 'react';

interface ResultsDisplayProps {
  analysis: string;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ analysis }) => {
  
  const formatMarkdown = (text: string) => {
    let html = text
      .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold mt-4 mb-2 text-brand-blue-light">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold mt-6 mb-3 border-b border-brand-gray-700 pb-2 text-white">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-8 mb-4">$1</h1>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/✅/g, '<span class="text-green-400 mr-2">✅</span>')
      .replace(/⚠️/g, '<span class="text-yellow-400 mr-2">⚠️</span>')
      .replace(/❌/g, '<span class="text-red-400 mr-2">❌</span>')
      .replace(/\n\s*-\s/g, '</li><li class="mb-1">')
      .replace(/\n\s*\*\s/g, '</li><li class="mb-1">')
      .replace(/<\/li><li class="mb-1">/, '<ul class="list-disc list-inside space-y-2 mt-2"><li>')
      .replace(/<\/ul>/, '</li></ul>')
      .replace(/\n/g, '<br />');

    // Clean up list formatting
    if (html.includes('</li><li class="mb-1">')) {
       html = '<ul class="list-disc list-inside space-y-2 mt-2">' + html.substring(html.indexOf('</li><li class="mb-1">') + 5);
       html += '</ul>';
    }
    
    return html;
  };

  return (
    <div className="w-full h-full overflow-y-auto">
      <div
        className="prose prose-invert prose-p:text-brand-gray-200 prose-strong:text-white prose-li:text-brand-gray-200"
        dangerouslySetInnerHTML={{ __html: formatMarkdown(analysis) }}
      />
    </div>
  );
};

export default ResultsDisplay;
