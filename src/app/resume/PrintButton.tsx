"use client";

export default function PrintButton() {
  return (
    <button type="button" className="cv-print no-print" onClick={() => window.print()}>
      Print / Save PDF
    </button>
  );
}
