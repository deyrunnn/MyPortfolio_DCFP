import React, { useEffect, useState } from 'react';
import { CvModal } from './CvModal';

const CV_URL = '/CV_DYRONCHEVPRING.pdf';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Timeline', href: '#timeline' },
];

export function Navbar({ visible = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    if (!visible) setMenuOpen(false);
  }, [visible]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  const handleOpenCv = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    setCvOpen(true);
  };

  return (
    <>
      <header
        aria-hidden={!visible}
        className={`fixed top-0 left-0 right-0 z-50 w-full px-4 pt-3 transition-all duration-300 sm:px-8 ${
          visible
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-5xl items-center justify-between rounded-full border px-3 py-2 sm:px-5"
          style={{
            backgroundColor: 'rgba(245, 239, 230, 0.94)',
            borderColor: 'rgba(122, 86, 44, 0.25)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            boxShadow: '0 14px 32px -16px rgba(0, 0, 0, 0.45)',
          }}
        >
          <a
            href="#top"
            onClick={handleNavClick}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold tracking-wider text-[#241c15]"
            style={{ backgroundColor: '#d8b07a' }}
          >
            DP
          </a>

          <div className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#2c2219] transition-colors hover:text-[#7a562c]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={CV_URL}
              onClick={handleOpenCv}
              className="hidden rounded-full border px-4 py-2 text-xs font-semibold text-[#2c2219] transition-colors hover:bg-[#2c2219]/10 sm:inline-flex sm:items-center sm:text-sm"
              style={{ borderColor: 'rgba(122, 86, 44, 0.35)' }}
            >
              View CV
            </a>

            <a
              href="#contact"
              onClick={handleNavClick}
              className="rounded-full px-4 py-2 text-xs font-semibold text-[#f5efe6] transition-opacity hover:opacity-90 sm:px-5 sm:text-sm"
              style={{ backgroundColor: '#6f4c28' }}
            >
              Contact
            </a>

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-full border text-[#2c2219] transition-colors hover:bg-[#2c2219]/10 md:hidden"
              style={{ borderColor: 'rgba(122, 86, 44, 0.28)' }}
            >
              {menuOpen ? (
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
              ) : (
                <span className="flex flex-col gap-1" aria-hidden="true">
                  <span className="block h-0.5 w-4 rounded bg-current" />
                  <span className="block h-0.5 w-4 rounded bg-current" />
                  <span className="block h-0.5 w-4 rounded bg-current" />
                </span>
              )}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div
            id="mobile-nav-drawer"
            className="mx-auto mt-2 max-w-5xl rounded-3xl border p-3 md:hidden"
            style={{
              backgroundColor: 'rgba(44, 34, 25, 0.96)',
              borderColor: 'rgba(229, 201, 159, 0.3)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              boxShadow: '0 24px 48px -18px rgba(0, 0, 0, 0.75)',
            }}
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={handleNavClick}
                    className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-[#f5efe6] transition-colors hover:bg-[#e5c99f]/15"
                  >
                    <span>{link.label}</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 text-[#e5c99f]"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>
                </li>
              ))}
              <li className="mt-1 border-t border-[#e5c99f]/20 pt-2">
                <a
                  href={CV_URL}
                  onClick={handleOpenCv}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold text-[#e5c99f] transition-colors hover:bg-[#e5c99f]/15"
                >
                  <span>View CV</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 text-[#e5c99f]"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        )}
      </header>

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} cvUrl={CV_URL} />
    </>
  );
}

export default Navbar;