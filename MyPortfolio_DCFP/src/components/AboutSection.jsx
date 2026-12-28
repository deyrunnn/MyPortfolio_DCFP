import React, { useEffect, useState } from 'react';
import { RevealOnScroll } from './RevealOnScroll';

const GALLERY_PHOTOS = [
  { src: '/assets/images/photo-1.jpg', alt: 'Dyron Pring photo 1' },
  { src: '/assets/images/photo-2.jpg', alt: 'Dyron Pring photo 2' },
  { src: '/assets/images/photo-3.jpg', alt: 'Dyron Pring photo 3' },
  { src: '/assets/images/photo-4.jpg', alt: 'Dyron Pring photo 4' },
  { src: '/assets/images/photo-5.jpg', alt: 'Dyron Pring photo 5' },
];

export function AboutSection({ canReveal = true }) {
  const [photos, setPhotos] = useState(GALLERY_PHOTOS);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhotos((prev) => [...prev.slice(1), prev[0]]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="about"
      className="scroll-mt-24 w-full px-5 pt-8 pb-16 sm:px-8 sm:pt-12 sm:pb-24 lg:px-14"
    >
      <RevealOnScroll canReveal={canReveal} className="mb-8 text-center sm:mb-10">
        <h2
          className="font-cursive text-[52px] font-normal leading-tight sm:text-[68px]"
          style={{ color: 'var(--tint)' }}
        >
          About Me
        </h2>
        <p
          className="mx-auto mt-3 max-w-xl text-sm leading-relaxed sm:text-base"
          style={{ color: 'var(--label-secondary)' }}
        >
          A quick look at who I am, the technologies I work with, and the passion
          driving my journey as a BSIT student and developer.
        </p>
      </RevealOnScroll>

      <div
        className="space-y-6 text-justify text-[15.5px] leading-[1.78] tracking-[-0.01em] sm:text-[17px]"
        style={{ color: 'var(--label-secondary)' }}
      >
        <RevealOnScroll canReveal={canReveal} delay={100}>
          <p>
            Currently pursuing a{' '}
            <strong className="font-semibold" style={{ color: 'var(--label-primary)' }}>
              Bachelor of Science in Information Technology
            </strong>{' '}
            at{' '}
            <strong className="font-semibold" style={{ color: 'var(--label-primary)' }}>
              City College of San Fernando Pampanga
            </strong>
            , I focus on bringing digital ideas to life through{' '}
            <strong className="font-semibold" style={{ color: 'var(--label-primary)' }}>
              practical web and system development
            </strong>
            . I enjoy the entire journey of a project&mdash;from figuring out the
            right direction and structuring the layout to seeing a working
            interface come together on screen. Whether I am working on an
            academic requirement or a personal concept, I try to make sure every
            piece serves a clear purpose. For me, building software is about
            balancing{' '}
            <strong className="font-semibold" style={{ color: 'var(--label-primary)' }}>
              clean, modern presentation
            </strong>{' '}
            with{' '}
            <strong className="font-semibold" style={{ color: 'var(--label-primary)' }}>
              solid, everyday functionality
            </strong>{' '}
            that people can rely on.
          </p>
        </RevealOnScroll>

        <RevealOnScroll canReveal={canReveal} delay={180}>
          <p>
            I approach my work with{' '}
            <strong className="font-semibold" style={{ color: 'var(--label-primary)' }}>
              patience, curiosity, and steady attention to detail
            </strong>
            . Instead of rushing through features just to finish quickly, I take
            the time to understand how everything connects across both the{' '}
            <strong className="font-semibold" style={{ color: 'var(--label-primary)' }}>
              front end and the data behind it
            </strong>
            . I also pay close attention to how interfaces feel on different
            screen sizes so the final experience remains natural and consistent
            for the user. That mindset helps me stay organized, spot issues
            early, and keep quality high across every deliverable.
          </p>
        </RevealOnScroll>

        <RevealOnScroll canReveal={canReveal} delay={260}>
          <p>
            As I continue growing in the IT field, I look forward to{' '}
            <strong className="font-semibold" style={{ color: 'var(--label-primary)' }}>
              collaborating with others
            </strong>{' '}
            who care about thoughtful, well-executed work. Each project teaches
            me something new about{' '}
            <strong className="font-semibold" style={{ color: 'var(--label-primary)' }}>
              problem-solving, communication, and adapting
            </strong>{' '}
            to different requirements along the way. I value clear feedback and{' '}
            <strong className="font-semibold" style={{ color: 'var(--label-primary)' }}>
              continuous learning
            </strong>{' '}
            because there is always a better way to refine a workflow or improve
            a design. Above all, I want to keep improving and building systems
            that genuinely help the people who use them.
          </p>
        </RevealOnScroll>
      </div>

      {/* 5-Photo Gallery */}
      <RevealOnScroll canReveal={canReveal} delay={120} className="mt-10 sm:mt-12">
        <div
          className="border-2 p-3 sm:p-4"
          style={{
            backgroundColor: 'var(--tint)',
            borderColor: 'rgba(61, 42, 20, 0.35)',
          }}
        >
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-5 lg:gap-4">
            {photos.map((photo, index) => (
              <div
                key={photo.src}
                className={`group border-2 p-1.5 sm:p-2 ${
                  index >= 2 ? 'hidden lg:block' : ''
                }`}
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'rgba(255, 250, 242, 0.55)',
                }}
              >
                <div className="aspect-square w-full overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}