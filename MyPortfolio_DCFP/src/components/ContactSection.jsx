import React, { useState } from 'react';

const CONTACT_LINKS = [
  {
    id: 'messenger',
    label: 'Messenger',
    handle: 'Message me directly',
    description: 'Fastest way to reach me for project inquiries or quick questions.',
    href: 'https://m.me/deyrunnn',
    cta: 'Open Messenger',
    external: true,
    accent: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'pringdyron9125@gmail.com',
    description: 'Best for formal collaborations, freelance proposals, and academic inquiries.',
    href: 'mailto:pringdyron9125@gmail.com',
    cta: 'Send Email',
    external: false,
    accent: false,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/deyrunnn',
    description: 'Explore my repositories, coursework systems, and web development projects.',
    href: 'https://github.com/deyrunnn',
    cta: 'View GitHub',
    external: true,
    accent: false,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
];

function ContactCard({ item }) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={item.href}
      target={item.external ? '_blank' : undefined}
      rel={item.external ? 'noopener noreferrer' : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300"
      style={{
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        backgroundColor: hovered
          ? 'rgba(84, 62, 43, 0.78)'
          : 'rgba(66, 49, 35, 0.56)',
        borderColor: hovered
          ? 'rgba(243, 211, 184, 0.65)'
          : item.accent
            ? 'rgba(229, 201, 159, 0.44)'
            : 'rgba(229, 201, 159, 0.2)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        boxShadow: hovered
          ? '0 22px 46px -16px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(255, 248, 236, 0.14)'
          : '0 18px 40px -18px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 248, 236, 0.08)',
      }}
    >
      <div>
        <div
          className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border transition-all duration-300"
          style={{
            backgroundColor: hovered
              ? 'rgba(243, 211, 184, 0.22)'
              : 'rgba(216, 176, 122, 0.14)',
            borderColor: hovered
              ? '#f3d3b8'
              : 'rgba(229, 201, 159, 0.35)',
            color: hovered
              ? '#f3d3b8'
              : '#e5c99f',
          }}
        >
          {item.icon}
        </div>

        <h3 className="text-xl font-semibold tracking-[-0.015em] text-[#f5efe6]">
          {item.label}
        </h3>

        <p className="mt-1 text-xs font-medium tracking-[0.06em] text-[#e5c99f]">
          {item.handle}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-[#c7b399]">
          {item.description}
        </p>
      </div>

      <div
        className="mt-6 flex items-center justify-between border-t pt-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-300"
        style={{
          borderColor: hovered
            ? 'rgba(243, 211, 184, 0.35)'
            : 'rgba(229, 201, 159, 0.15)',
          color: hovered ? '#f3d3b8' : '#f3dcb8',
        }}
      >
        <span>{item.cta}</span>
        <span
          aria-hidden="true"
          className="transition-transform duration-300"
          style={{
            transform: hovered ? 'translateX(4px)' : 'translateX(0)',
          }}
        >
          →
        </span>
      </div>
    </a>
  );
}

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 w-full px-5 py-16 sm:px-8 sm:py-24 lg:px-14"
      style={{
        background:
          'radial-gradient(circle at 50% 100%, rgba(166, 124, 74, 0.16), transparent 55%), #2c2219',
        borderTop: '1px solid rgba(216, 185, 138, 0.2)',
      }}
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center sm:mb-14">
          <h2
            className="font-cursive text-[52px] font-normal leading-tight sm:text-[68px]"
            style={{ color: '#f5efe6' }}
          >
            Contact
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#c7b399] sm:text-base">
            Have a project in mind, want to collaborate, or just want to connect?
            Reach out through any of my channels below.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {CONTACT_LINKS.map((item) => (
            <ContactCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}