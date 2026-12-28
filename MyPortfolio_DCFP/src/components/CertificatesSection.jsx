import React, { useEffect, useMemo, useState } from 'react';

const CERT_FILES = [
  'aca1.jpg', 'aca2.jpg', 'aca3.jpg', 'aca4.jpg', 'aca5.jpg',
  'aca6.jpg', 'aca7.jpg', 'aca8.jpg', 'aca9.jpg', 'aca10.jpg', 'aca11.jpg',
  'data1.jpg', 'data2.jpg', 'data3.jpg', 'data4.jpg', 'data5.jpg', 'data6.jpg', 'data7.png',
  'hackathon1.jpg', 'hackathon2.jpg',
  'ibm1.png', 'ibm2.png', 'ibm3.png', 'ibm4.png', 'ibm5.png', 'ibm6.png', 'ibm7.png',
  'journo1.jpg', 'journo2.jpg',
  'other.jpg', 'py.png', 'qa1.jpg', 'soa.jpg', 'sports.jpg',
];

const CERTIFICATES = CERT_FILES.map((file, index) => ({
  id: `cert-${index + 1}`,
  number: index + 1,
  image: `/assets/cert/${file}`,
  alt: file.replace(/\.[^.]+$/, ''),
}));

function MarqueeRow({
  items,
  direction = 'rtl',
  durationSec = 52,
  failedIds,
  onMarkFailed,
  onSelectCert,
}) {
  const loopItems = useMemo(() => [...items, ...items], [items]);
  const animClass = direction === 'ltr' ? 'cert-marquee-ltr' : 'cert-marquee-rtl';

  return (
    <div className="relative w-full overflow-hidden py-1">
      <div
        className={`cert-marquee-track flex w-max gap-4 sm:gap-5 ${animClass}`}
        style={{ animationDuration: `${durationSec}s` }}
      >
        {loopItems.map((cert, i) => (
          <button
            key={`${cert.id}-${direction}-${i}`}
            type="button"
            onClick={() => onSelectCert(cert)}
            aria-label={`View ${cert.alt} full screen`}
            className="group w-[260px] shrink-0 cursor-pointer border-2 p-2 text-left transition-transform duration-300 hover:scale-[1.01] sm:w-[320px] sm:p-2.5 lg:w-[370px]"
            style={{
              backgroundColor: 'var(--tint)',
              borderColor: 'rgba(61, 42, 20, 0.35)',
            }}
          >
            <div
              className="border-2 p-1.5 sm:p-2"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'rgba(255, 250, 242, 0.55)',
              }}
            >
              {failedIds[cert.id] ? (
                <div className="flex aspect-[16/10] w-full items-center justify-center bg-white px-3 text-center text-xs text-[#6b5642]">
                  {cert.image}
                </div>
              ) : (
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                  <img
                    src={cert.image}
                    alt={cert.alt}
                    loading="lazy"
                    draggable={false}
                    onError={() => onMarkFailed(cert.id)}
                    className="h-full w-full select-none object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/35">
                    <span className="translate-y-1.5 rounded-full bg-[#1a140f]/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#faf6f0] opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      View
                    </span>
                  </div>
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function CertificatesSection() {
  const [failedIds, setFailedIds] = useState({});
  const [selectedCert, setSelectedCert] = useState(null);

  const markFailed = (id) => {
    setFailedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  useEffect(() => {
    if (!selectedCert) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCert]);

  const { row1, row2, row3 } = useMemo(() => {
    const r1 = [];
    const r2 = [];
    const r3 = [];
    CERTIFICATES.forEach((cert, idx) => {
      if (idx % 3 === 0) r1.push(cert);
      else if (idx % 3 === 1) r2.push(cert);
      else r3.push(cert);
    });
    return { row1: r1, row2: r2, row3: r3 };
  }, []);

  return (
    <section
      id="certificates"
      className="scroll-mt-24 w-full overflow-x-clip py-16 sm:py-24"
    >
      <style>{`
        @keyframes certMarqueeRtl {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes certMarqueeLtr {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .cert-marquee-rtl {
          animation: certMarqueeRtl linear infinite;
          will-change: transform;
        }
        .cert-marquee-ltr {
          animation: certMarqueeLtr linear infinite;
          will-change: transform;
        }
        #certificates:hover .cert-marquee-track,
        #certificates.cert-modal-open .cert-marquee-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .cert-marquee-track { animation: none !important; }
        }
      `}</style>

      <div className={selectedCert ? 'cert-modal-open' : ''}>
        <div className="mb-8 px-4 text-center sm:mb-10">
          <h2
            className="font-cursive text-[52px] font-normal leading-tight sm:text-[68px]"
            style={{ color: 'var(--tint)' }}
          >
            Certificates
          </h2>
          <p
            className="mx-auto mt-3 max-w-xl text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--label-secondary)' }}
          >
            A timeline of specialized courses, technical seminars, and milestones
            reflecting my continuous growth and practical skills in modern tech.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:gap-5">
          <MarqueeRow
            items={row1}
            direction="rtl"
            durationSec={50}
            failedIds={failedIds}
            onMarkFailed={markFailed}
            onSelectCert={setSelectedCert}
          />
          <MarqueeRow
            items={row2}
            direction="ltr"
            durationSec={56}
            failedIds={failedIds}
            onMarkFailed={markFailed}
            onSelectCert={setSelectedCert}
          />
          <MarqueeRow
            items={row3}
            direction="rtl"
            durationSec={52}
            failedIds={failedIds}
            onMarkFailed={markFailed}
            onSelectCert={setSelectedCert}
          />
        </div>
      </div>

      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.alt}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/75 p-4 backdrop-blur-xs sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-5xl flex-col items-end gap-3"
          >
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              aria-label="Close certificate preview"
              className="cursor-pointer p-1 text-3xl leading-none text-black transition-opacity hover:opacity-75"
            >
              &times;
            </button>

            <div
              className="w-full border-2 p-2.5 sm:p-4"
              style={{
                backgroundColor: 'var(--tint)',
                borderColor: 'rgba(61, 42, 20, 0.35)',
              }}
            >
              <div
                className="border-2 p-2 sm:p-3"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'rgba(255, 250, 242, 0.55)',
                }}
              >
                {failedIds[selectedCert.id] ? (
                  <div className="flex aspect-[16/10] max-h-[78vh] w-full items-center justify-center bg-white px-4 text-center text-sm text-[#6b5642]">
                    {selectedCert.image}
                  </div>
                ) : (
                  <div className="flex max-h-[78vh] w-full items-center justify-center overflow-hidden bg-white">
                    <img
                      src={selectedCert.image}
                      alt={selectedCert.alt}
                      className="max-h-[78vh] w-full object-contain"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}