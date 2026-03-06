"use client";

import { useState, useRef } from "react";

export default function ResumeToPDFTool() {
  const [text, setText] = useState("");
  const previewRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    if (previewRef.current) {
      const printWindow = window.open("", "_blank");
      if (!printWindow) return;
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Resume PDF</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: 'Segoe UI', system-ui, sans-serif; color: #1a1a1a; line-height: 1.6; padding: 40px; max-width: 800px; margin: 0 auto; font-size: 13px; white-space: pre-wrap; }
            @media print { body { padding: 20px; } }
          </style>
        </head>
        <body>
          ${previewRef.current.innerHTML}
          <script>window.print(); window.close();<\/script>
        </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  return (
    <div>
      <p className="text-sm text-[var(--color-text-light)] mb-4">
        Paste your resume text below and convert it to a clean, professional
        PDF. The formatting will be preserved for any application portal.
      </p>

      <textarea
        className="rf-input min-h-[250px] mb-4 font-mono text-sm"
        placeholder="Paste your resume text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        onClick={handlePrint}
        disabled={text.trim().length < 20}
        className="rf-btn mb-6 disabled:opacity-50"
      >
        Convert to PDF
      </button>

      {text.trim().length >= 20 && (
        <div className="mt-4">
          <h3 className="font-bold text-[var(--color-primary)] mb-3">
            Preview
          </h3>
          <div
            ref={previewRef}
            className="bg-white border border-gray-200 rounded-lg p-8 shadow-lg font-sans text-sm whitespace-pre-wrap leading-relaxed"
          >
            {text}
          </div>
        </div>
      )}
    </div>
  );
}
