import React, { useState, useCallback } from 'react';

interface OutputDisplayProps {
  description: string;
}

const CopyIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

const CheckIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);


const OutputDisplay: React.FC<OutputDisplayProps> = ({ description }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = useCallback(() => {
    if (!description || isCopied) return;
    navigator.clipboard.writeText(description).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
    });
  }, [description, isCopied]);

  if (!description) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-600 dark:text-gray-500">Your refined app description will appear here.</p>
      </div>
    );
  }

  return (
    <div className="relative h-full">
      <button
        onClick={handleCopy}
        disabled={isCopied}
        className="absolute top-2 right-2 p-2 bg-white/30 dark:bg-gray-700/50 hover:bg-white/50 dark:hover:bg-gray-600/50 disabled:cursor-not-allowed rounded-full text-gray-700 dark:text-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800/0 focus:ring-blue-500"
        aria-label={isCopied ? "Copied to clipboard" : "Copy to clipboard"}
        title={isCopied ? "Copied!" : "Copy to clipboard"}
      >
        <span className="sr-only">{isCopied ? 'Copied' : 'Copy'}</span>
        {isCopied ? <CheckIcon /> : <CopyIcon />}
      </button>
      <div className="prose prose-lg dark:prose-invert max-w-none prose-p:text-gray-800 dark:prose-p:text-gray-300 prose-headings:text-gray-900 dark:prose-headings:text-gray-100 h-full overflow-y-auto pr-4">
        <div className="whitespace-pre-wrap font-sans text-inherit">{description}</div>
      </div>
    </div>
  );
};

export default OutputDisplay;