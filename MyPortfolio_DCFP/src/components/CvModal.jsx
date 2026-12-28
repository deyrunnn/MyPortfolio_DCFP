import React, { useEffect, useState } from 'react';

const ZOOM_LEVELS = [75, 100, 125];

export function CvModal({
  open,
  onClose,
  cvUrl = '/CV_DYRONCHEVPRING.pdf',
  title = 'Dyron Chev F. Pring — CV',
  fileName = 'CV_DYRONCHEVPRING.pdf',
}) {
  const [zoomIndex, setZoomIndex] = useState(1); // 100% default
  const [viewKey, setViewKey] = useState(0);

  const zoom = ZOOM_LEVELS[zoomIndex];

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const pdfSrc = `${cvUrl}#toolbar=1&navpanes=0&zoom=${zoom}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[70] flex flex-col bg-[#140e09]/90 backdrop-blur-md sm:p-5"
      onClick={onClose}
    >
      <div
        className="mx-auto flex h-full w-full max-w-5xl flex-col overflow-hidden bg-[#1e1610] shadow-2xl sm:rounded-3xl sm:border"
        style={{ borderColor: 'rgba(216, 176, 122, 0.28)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar: compact on mobile, full controls on sm+ */}
        <div
          className="flex items-center justify-between gap-2 border-b px-4 py-3 sm:px-6"
          style={{
            backgroundColor: '#fffaf2',
            borderColor: 'rgba(61, 42, 20, 0.14)',
          }}
        >
          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold text-[#1d140c]">{title}</h2>
            <p className="hidden truncate text-xs text-[#1d140c]/65 sm:block">
              {fileName}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Desktop-only Zoom Controls */}
            <div
              className="hidden items-center rounded-full border bg-[#f5efe6] sm:flex"
              style={{ borderColor: 'rgba(122, 86, 44, 0.3)' }}
            >
              <button
                type="button"
                onClick={() => setZoomIndex((i) => Math.max(0, i - 1))}
                disabled={zoomIndex === 0}
                aria-label="Zoom out PDF"
                className="px-2.5 py-1 text-xs font-bold text-[#2c2219] disabled:opacity-35"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                </svg>
              </button>
              <span className="px-1.5 text-xs font-semibold tabular-nums text-[#2c2219]">
                {zoom}%
              </span>
              <button
                type="button"
                onClick={() => setZoomIndex((i) => Math.min(ZOOM_LEVELS.length - 1, i + 1))}
                disabled={zoomIndex === ZOOM_LEVELS.length - 1}
                aria-label="Zoom in PDF"
                className="px-2.5 py-1 text-xs font-bold text-[#2c2219] disabled:opacity-35"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <path d="M12 5v14" />
                  <path d="M5 12h14" />
                </svg>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setZoomIndex(1);
                setViewKey((k) => k + 1);
              }}
              aria-label="Reset PDF zoom"
              className="hidden rounded-full border p-2 text-[#2c2219] transition-colors hover:bg-[#2c2219]/10 sm:inline-flex"
              style={{ borderColor: 'rgba(122, 86, 44, 0.3)' }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </button>

            <a
              href={cvUrl}
              download={fileName}
              aria-label={`Download ${fileName}`}
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#fffaf2] transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#6f4c28' }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path d="M12 3v12" />
                <path d="m7 10 5 5 5-5" />
                <path d="M5 21h14" />
              </svg>
              <span>Download</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close PDF viewer"
              className="flex h-8 w-8 items-center justify-center rounded-full border text-[#1d140c] transition-colors hover:bg-[#1d140c]/10"
              style={{ borderColor: 'rgba(122, 86, 44, 0.3)' }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* PDF Viewer */}
        <div className="relative flex-1 overflow-auto bg-[#1e1610]">
          <iframe
            key={`${viewKey}-${zoom}-${cvUrl}`}
            src={pdfSrc}
            title={title}
            className="h-full min-h-[70vh] w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}

export default CvModal;