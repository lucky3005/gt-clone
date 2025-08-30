import React from "react";

export default function ModalVideo({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-white max-w-3xl w-full rounded overflow-hidden">
        <div className="p-4 flex justify-between items-center">
          <h3 className="font-semibold">Preview</h3>
          <button onClick={onClose} aria-label="close">✕</button>
        </div>
        <div className="aspect-video">
          <iframe title="preview video" className="w-full h-full" src="https://www.youtube.com/embed/dQw4w9WgXcQ" frameBorder="0" allowFullScreen></iframe>
        </div>
      </div>
    </div>
  );
}
