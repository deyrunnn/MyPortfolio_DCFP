import React, { useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroVideoSection } from './components/HeroVideoSection';
import { TechStackMarquee } from './components/TechStackMarquee';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificatesSection } from './components/CertificatesSection';
import { TimelineSection } from './components/TimelineSection';
import { GitHubContributions } from './components/GitHubContributions';
import { ContactSection } from './components/ContactSection';
import { useVideoScrollLock } from './hooks/useVideoScrollLock';
import { Footer } from './components/Footer';
import { PortfolioChatbot } from './components/PortfolioChatbot';

export default function App() {
  const videoRef = useRef(null);
  const { isOverlayVisible } = useVideoScrollLock(videoRef);
  const [hasVideoFinished, setHasVideoFinished] = useState(false);
  const [showNavbar, setShowNavbar] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const updateMobile = () => setIsMobile(mq.matches);
    updateMobile();
    mq.addEventListener('change', updateMobile);
    return () => mq.removeEventListener('change', updateMobile);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => {
      video.pause();
      video.currentTime = 0;
      setHasVideoFinished(true);
    };

    const handlePlay = () => {
      setHasVideoFinished(false);
    };

    video.addEventListener('ended', handleEnded);
    video.addEventListener('play', handlePlay);

    return () => {
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('play', handlePlay);
    };
  }, []);

  useEffect(() => {
    const updateScrollState = () => {
      const aboutEl = document.getElementById('about');
      if (aboutEl) {
        const rect = aboutEl.getBoundingClientRect();
        setShowNavbar(rect.top <= 80);
      } else {
        setShowNavbar(false);
      }

      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      setShowScrollTop(docHeight > window.innerHeight && scrollBottom >= docHeight - 120);
    };

    updateScrollState();

    const aboutEl = document.getElementById('about');
    const observer = aboutEl
      ? new IntersectionObserver(updateScrollState, { threshold: [0, 0.05, 0.25] })
      : null;

    if (aboutEl && observer) observer.observe(aboutEl);
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [hasVideoFinished]);

  const handleProjectRenameAction = (project) => {
    console.log('RENAME ME clicked for:', project.id);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showStackBar = isMobile || hasVideoFinished;

  return (
    <>
      <Navbar visible={showNavbar} />
      <div id="top" />
      <HeroVideoSection
        videoRef={videoRef}
        isOverlayVisible={isOverlayVisible || hasVideoFinished}
      />
      {showStackBar && <TechStackMarquee />}
      <AboutSection canReveal={hasVideoFinished} />
      <ProjectsSection
        canReveal={hasVideoFinished}
        onRenameAction={handleProjectRenameAction}
      />
      <CertificatesSection canReveal={hasVideoFinished} />
      <TimelineSection canReveal={hasVideoFinished} />
      <GitHubContributions username="deyrunnn" />
      <ContactSection />
      <Footer />
      <PortfolioChatbot visible={hasVideoFinished} />

      <button
        type="button"
        onClick={handleScrollToTop}
        aria-label="Scroll back to top"
        className={`fixed bottom-24 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 sm:right-6 ${
          showScrollTop
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-4 opacity-0 pointer-events-none'
        }`}
        style={{
          backgroundColor: 'rgba(245, 239, 230, 0.94)',
          borderColor: 'rgba(122, 86, 44, 0.35)',
          color: '#2c2219',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 14px 32px -14px rgba(0, 0, 0, 0.55)',
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
      </button>
    </>
  );
}