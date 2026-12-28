import React from 'react';

export function EmptyNavSections() {
  return (
    <main
      className="relative z-10 px-6 -mt-8 pt-12 sm:-mt-9 sm:pt-14"
      style={{ backgroundColor: 'var(--bg-page)' }}
    >
      <section id="projects" className="mx-auto min-h-[70vh] max-w-[960px] py-20" />
      <section id="contact" className="mx-auto min-h-[70vh] max-w-[960px] py-20" />
    </main>
  );
}