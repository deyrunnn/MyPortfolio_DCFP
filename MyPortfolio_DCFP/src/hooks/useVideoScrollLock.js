import { useEffect, useRef, useState } from 'react';

const LOCK_DURATION_MS = 10000;

export function useVideoScrollLock(videoRef) {
  const [isOverlayVisible, setIsOverlayVisible] = useState(true);
  const isLockedRef = useRef(false);
  const hasWatchedRef = useRef(false);
  const lockTimerRef = useRef(null);
  const touchStartYRef = useRef(0);
  const lastScrollYRef = useRef(0);

  const clearLockTimer = () => {
    if (lockTimerRef.current) {
      clearTimeout(lockTimerRef.current);
      lockTimerRef.current = null;
    }
  };

  const unlockScroll = () => {
    clearLockTimer();
    isLockedRef.current = false;
    hasWatchedRef.current = true;
    document.body.classList.remove('scroll-locked');
  };

  const startVideoLock = () => {
    if (isLockedRef.current || hasWatchedRef.current) return;

    isLockedRef.current = true;
    document.body.classList.add('scroll-locked');
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIsOverlayVisible(false);

    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.currentTime = 0;
      videoEl.play().catch((err) => console.warn('Video play prevented:', err));
    }

    lockTimerRef.current = setTimeout(() => {
      unlockScroll();
    }, LOCK_DURATION_MS);
  };

  const resetToLanding = () => {
    clearLockTimer();
    isLockedRef.current = false;
    hasWatchedRef.current = false;
    document.body.classList.remove('scroll-locked');
    setIsOverlayVisible(true);

    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.pause();
      videoEl.currentTime = 0;
    }
  };

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleTouchStart = (e) => {
      touchStartYRef.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      if (isLockedRef.current) {
        e.preventDefault();
        return;
      }
      if (!hasWatchedRef.current && window.scrollY <= 5) {
        const currentY = e.touches[0].clientY;
        if (touchStartYRef.current - currentY > 8) {
          e.preventDefault();
          startVideoLock();
        }
      }
    };

    const handleWheel = (e) => {
      if (isLockedRef.current) {
        e.preventDefault();
        return;
      }
      if (!hasWatchedRef.current && window.scrollY <= 5 && e.deltaY > 0) {
        e.preventDefault();
        startVideoLock();
      }
    };

    const handleScroll = () => {
      if (isLockedRef.current) {
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      const currentY = window.scrollY;
      if (hasWatchedRef.current && lastScrollYRef.current > 20 && currentY <= 2) {
        resetToLanding();
      }
      lastScrollYRef.current = currentY;
    };

    const videoEl = videoRef.current;
    const handleEnded = () => {
      if (isLockedRef.current) {
        unlockScroll();
      }
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('scroll', handleScroll, { passive: true });
    videoEl?.addEventListener('ended', handleEnded);

    return () => {
      clearLockTimer();
      document.body.classList.remove('scroll-locked');
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleScroll);
      videoEl?.removeEventListener('ended', handleEnded);
    };
  }, [videoRef]);

  return { isOverlayVisible };
}
