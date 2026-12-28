import React from 'react';

export function HeroVideoSection({ videoRef, isOverlayVisible }) {
  return (
    <div id="top" className="hero-wrapper">
      <section className="hero-section">
        <video
          ref={videoRef}
          id="heroVideo"
          src="/assets/video/dcfp_coding.mp4"
          muted
          playsInline
          preload="auto"
          className="hero-video"
        />

        <div
          id="heroOverlay"
          className={`hero-scrim absolute inset-0 z-10 flex flex-col items-center justify-center px-6 pt-14 pb-6 text-center transition-opacity duration-500 sm:px-10 sm:pt-0 sm:pb-0 ${
            isOverlayVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <p className="hig-eyebrow mb-3 rounded-full px-3.5 py-1 text-[11px] font-medium uppercase sm:mb-4">
            BSIT &bull; Full-Stack Web Developer
          </p>
          <h1
            className="hig-display text-[40px] font-semibold sm:text-[90px]"
            style={{ color: 'var(--hero-title)' }}
          >
            Dyron Chev F. Pring
          </h1>
          <p
            className="mt-3 max-w-[580px] text-[15px] leading-[1.47] tracking-[-0.015em] sm:mt-4 sm:text-[19px]"
            style={{ color: 'var(--hero-body)' }}
          >
            Turning real-world problems into working digital solutions&mdash;taking projects from early research and prototyping through clean code, testing, and deployment.
          </p>
          <div
            className="mt-6 flex flex-col items-center gap-1.5 animate-pulse sm:mt-10"
            style={{ color: 'var(--hero-body)' }}
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.14em]">
              Scroll down to play
            </span>
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </section>
    </div>
  );
}