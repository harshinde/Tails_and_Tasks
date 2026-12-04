"use client";

export function PrintButton() {
  return (
    <button className="btn btn-ink" type="button" onClick={() => window.print()}>
      Print this A4 page
    </button>
  );
}
