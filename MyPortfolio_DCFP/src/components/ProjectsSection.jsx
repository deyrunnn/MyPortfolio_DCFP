import React, { useState } from 'react';
import { RevealOnScroll } from './RevealOnScroll';
import { CvModal } from './CvModal';

const MANUSCRIPT_DOC = {
  url: '/IRIS_MANUSCRIPT.pdf',
  title: 'Iris & Ocular Biometrics — Research Manuscript',
  fileName: 'IRIS_MANUSCRIPT.pdf',
};

const PROJECTS = [
  {
    id: 'iris-attendance',
    image: '/assets/images/project-1.png',
    imageAlt: 'Iris Recognition & Ocular Biometrics Attendance System preview',
    stack: 'PYTHON · OPENCV · FLASK',
    awards: ['Best Capstone', 'Best Innovation'],
    title: 'Iris Recognition & Ocular Biometrics Attendance System',
    description:
      'A web-based attendance system that replaces manual sign-ins with contactless iris recognition. Built with Python and OpenCV to handle live ocular capture, preprocessing, and pattern matching directly through the browser. A Flask backend and MySQL database manage multi-user enrollment, timestamped attendance records, and automated reporting from a single admin dashboard.',
    isPrivate: true,
    hasManuscript: true,
  },
  {
    id: 'ecoreward-rvm',
    image: '/assets/images/project-2.png',
    imageAlt: 'EcoReward RVM: Smart Recycling with Hygiene Incentives preview',
    stack: 'ARDUINO · IOT · SENSORS · HARDWARE',
    awards: ['Best Capstone'],
    title: 'EcoReward RVM: Smart Recycling with Hygiene Incentives',
    description:
      'A physical reverse vending machine programmed on Arduino to encourage proper plastic bottle disposal by dispensing hygiene items as rewards. Integrates sensor-based detection, microcontroller logic, and automated dispensing mechanisms so users can deposit recyclables and receive incentives on the spot in a standalone, easy-to-use kiosk.',
    isPrivate: true,
    hasManuscript: false,
  },
  {
    id: 'cenro-hackathon',
    image: '/assets/images/project-3.png',
    imageAlt: 'City Environment and Natural Resources Office - Hackathon System preview',
    stack: 'WEB-BASED · IOT · REACT JS · GO · POSTGRESQL',
    awards: ['Finalist'],
    title: 'City Environment and Natural Resources Office - Hackathon System with IoT Integration',
    description:
      'A web-based environmental monitoring and management system developed during the hackathon for the City Environment and Natural Resources Office. Built with a React JS frontend, Go backend, and PostgreSQL database alongside IoT sensor integration to centralize field data, organize environmental records, streamline report intake, and support faster coordination for office staff.',
    isPrivate: true,
    hasManuscript: false,
  },
];

function LockIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

export function ProjectsSection({ canReveal = true }) {
  const [manuscriptOpen, setManuscriptOpen] = useState(false);

  return (
    <>
      <section
        id="projects"
        className="scroll-mt-24 w-full px-5 py-16 sm:px-8 sm:py-20 lg:px-14"
        style={{
          backgroundColor: '#2c2219',
          borderTop: '1px solid rgba(122, 86, 44, 0.35)',
          borderBottom: '1px solid rgba(122, 86, 44, 0.35)',
        }}
      >
        <RevealOnScroll canReveal={canReveal} className="mb-10 text-center sm:mb-12">
          <h2 className="font-cursive text-[52px] font-normal leading-tight text-[#f5efe6] sm:text-[68px]">
            Projects
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#c7b399] sm:text-base">
            A collection of web applications, academic systems, and real-world solutions
            I&apos;ve built from concept to deployment.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
          {PROJECTS.map((project, index) => (
            <RevealOnScroll
              key={project.id}
              canReveal={canReveal}
              delay={100 + index * 80}
              className="h-full"
            >
              <article
                className="flex h-full flex-col overflow-hidden rounded-xl border transition-transform duration-300 hover:-translate-y-1"
                style={{
                  backgroundColor: '#faf6f0',
                  borderColor: 'rgba(122, 86, 44, 0.2)',
                  boxShadow: '0 16px 36px -14px rgba(0, 0, 0, 0.45)',
                }}
              >
                <div
                  className="relative aspect-[16/10] w-full overflow-hidden"
                  style={{
                    background:
                      'linear-gradient(135deg, #3d3126 0%, #2b2118 100%)',
                  }}
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to bottom, rgba(0, 0, 0, 0.08), rgba(0, 0, 0, 0.36))',
                    }}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className="inline-block h-4 w-1 shrink-0 rounded-full"
                        style={{ backgroundColor: 'var(--tint)' }}
                      />
                      <p
                        className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                        style={{ color: '#7a6550' }}
                      >
                        {project.stack}
                      </p>
                    </div>

                    <div className="mt-2.5 flex min-h-[24px] flex-wrap items-center gap-1.5">
                      {project.awards.map((award) => (
                        <span
                          key={award}
                          className="inline-flex h-6 items-center whitespace-nowrap rounded-full border px-2.5 text-[10px] font-semibold uppercase leading-none tracking-[0.08em]"
                          style={{
                            backgroundColor: 'rgba(122, 86, 44, 0.12)',
                            borderColor: 'rgba(122, 86, 44, 0.35)',
                            color: '#6b4a26',
                          }}
                        >
                          {award}
                        </span>
                      ))}
                    </div>

                    <h3
                      className="mt-3 text-xl font-bold leading-snug tracking-[-0.015em]"
                      style={{ color: '#241c15' }}
                    >
                      {project.title}
                    </h3>

                    <p
                      className="mt-3 text-justify text-sm leading-[1.72]"
                      style={{ color: '#5c4e41' }}
                    >
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                    {project.isPrivate && (
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold tracking-[0.02em] text-[#f5efe6] opacity-95"
                        style={{ backgroundColor: 'var(--tint)' }}
                      >
                        <LockIcon />
                        <span>Private Project</span>
                      </button>
                    )}

                    {project.hasManuscript && (
                      <button
                        type="button"
                        onClick={() => setManuscriptOpen(true)}
                        className="inline-flex flex-1 items-center justify-center rounded-lg border px-4 py-3 text-sm font-semibold tracking-[0.02em] transition-colors hover:bg-[#f5efe6] active:scale-[0.99]"
                        style={{
                          backgroundColor: '#fffaf2',
                          borderColor: 'rgba(122, 86, 44, 0.35)',
                          color: '#241c15',
                        }}
                      >
                        View Manuscript
                      </button>
                    )}
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      <CvModal
        open={manuscriptOpen}
        onClose={() => setManuscriptOpen(false)}
        cvUrl={MANUSCRIPT_DOC.url}
        title={MANUSCRIPT_DOC.title}
        fileName={MANUSCRIPT_DOC.fileName}
      />
    </>
  );
}

export default ProjectsSection;