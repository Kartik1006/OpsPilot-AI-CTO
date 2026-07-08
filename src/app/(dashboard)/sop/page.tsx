'use client';

import { useState } from 'react';

export default function SOPPage() {
  const [prompt, setPrompt] = useState('');

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">SOP Generator</h1>
        <p className="mt-2 text-muted-foreground">
          Generate standard operating procedures from your knowledge base
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input */}
        <div className="rounded-lg border">
          <div className="border-b px-6 py-4">
            <h2 className="text-lg font-semibold">Describe the procedure</h2>
          </div>
          <div className="p-6">
            <textarea
              placeholder="Describe the process or procedure you want to create an SOP for..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={8}
              className="w-full resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <button
              disabled={!prompt.trim()}
              className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              Generate SOP
            </button>
          </div>
        </div>

        {/* Preview */}
        <div className="rounded-lg border">
          <div className="border-b px-6 py-4">
            <h2 className="text-lg font-semibold">Preview</h2>
          </div>
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <svg className="mb-4 h-12 w-12 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-muted-foreground">
              Generated SOP will appear here
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}