import React from 'react';

export function Footer() {
  return (
    <footer
      className="w-full px-4 py-6 text-center sm:px-8 sm:py-7"
      style={{
        backgroundColor: '#f3d3b8',
        borderTop: '1px solid rgba(44, 34, 25, 0.14)',
      }}
    >
      <div
        className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] sm:flex-row sm:gap-2 sm:text-xs sm:tracking-[0.18em]"
        style={{ color: '#2c2219' }}
      >
        <span className="text-center">
          PORTFOLIO BUILT BY: DYRON CHEV F. PRING
        </span>
        <span className="hidden opacity-50 sm:inline" aria-hidden="true">
          |
        </span>
        <span className="text-center">ALL RIGHTS RESERVED 2026</span>
      </div>
    </footer>
  );
}

export default Footer;