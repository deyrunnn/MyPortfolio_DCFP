import React from 'react';

const TIMELINE_GROUPS = [
  {
    id: 'education',
    label: 'EDUCATION',
    sideOnDesktop: 'right',
    items: [
      {
        id: 'bsit',
        title: 'Bachelor of Science in Information Technology (BSIT)',
        subtitle: 'CITY COLLEGE OF SAN FERNANDO',
        period: '2024 – PRESENT',
        active: true,
      },
      {
        id: 'shs-abm',
        title: 'Senior High School — ABM',
        subtitle: 'SINDALAN NATIONAL HIGH SCHOOL',
        period: '2022 – 2024',
        active: false,
      },
    ],
  },
  {
    id: 'experience',
    label: 'EXPERIENCE',
    sideOnDesktop: 'left',
    items: [
      {
        id: 'co-ceo',
        title: 'Co-CEO & Full-Stack Developer',
        subtitle: 'EASYWEBPH',
        period: '2025 – PRESENT',
        active: true,
      },
      {
        id: 'hackathon',
        title: 'City of San Fernando Pampanga - Hackathon',
        subtitle: 'FRONTEND DEVELOPER WITH A MIX OF BACKEND',
        period: '2026',
        active: false,
      },
      {
        id: 'system-integration',
        title: 'System Integration and Analysis',
        subtitle: 'C# · MVC',
        period: '2026',
        active: false,
      },
      {
        id: 'data-scalability',
        title: 'Data Scalability and Analytics',
        subtitle: 'PYTHON · CRISP-DM · PREDICTIVE ANALYSIS',
        period: '2026',
        active: false,
      },
      {
        id: 'data-analytics',
        title: 'Data Analytics',
        subtitle: 'PYTHON',
        period: '2026',
        active: false,
      },
      {
        id: 'quality-assurance',
        title: 'Quality Assurance',
        subtitle: 'COURSE',
        period: '2026',
        active: false,
      },
      {
        id: 'secretary',
        title: 'BSIT Secretary',
        subtitle: 'INSTITUTE OF INFORMATION TECHNOLOGY STUDENT COUNCIL',
        period: '2025',
        active: false,
      },
      {
        id: 'first-year-rep',
        title: 'BSIT 1st-Year Rep',
        subtitle: 'INSTITUTE OF INFORMATION TECHNOLOGY STUDENT COUNCIL',
        period: '2024 – 2025',
        active: false,
      },
      {
        id: 'freelancing',
        title: 'Freelancing',
        subtitle: 'CUSTOM SOLUTIONS, WEB APPS, ACADEMICS, SYSTEMS & ETC.',
        period: '2024 – PRESENT',
        active: false,
      },
      {
        id: 'hci-uiux',
        title: 'Human-Computer Interaction',
        subtitle: 'FIGMA · UI/UX DESIGN & WEB DESIGNING',
        period: '2024',
        active: false,
      },
      {
        id: 'hello-world',
        title: 'My First "Hello World"',
        subtitle: 'BEGINNING OF IT JOURNEY',
        period: '2024',
        active: false,
      },
    ],
  },
];

function GlassTimelineCard({ item }) {
  return (
    <article
      className="w-full rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-0.5 md:p-6"
      style={{
        backgroundColor: 'rgba(66, 49, 35, 0.58)',
        borderColor: item.active
          ? 'rgba(229, 201, 159, 0.46)'
          : 'rgba(229, 201, 159, 0.2)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        boxShadow:
          '0 18px 40px -18px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 248, 236, 0.08)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className="inline-flex h-6 items-center rounded-full border px-2.5 text-[10px] font-semibold uppercase tracking-[0.14em]"
          style={{
            backgroundColor: item.active
              ? 'rgba(216, 176, 122, 0.18)'
              : 'rgba(245, 239, 230, 0.06)',
            borderColor: item.active
              ? 'rgba(229, 201, 159, 0.45)'
              : 'rgba(245, 239, 230, 0.15)',
            color: item.active ? '#f3dcb8' : '#cbb89e',
          }}
        >
          {item.period}
        </span>
      </div>

      <h4 className="mt-3 text-lg font-semibold leading-snug tracking-[-0.015em] text-[#f5efe6] sm:text-xl">
        {item.title}
      </h4>

      <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#c7b399]">
        {item.subtitle}
      </p>
    </article>
  );
}

function SpineGroupHeader({ label, sideOnDesktop }) {
  const isLeft = sideOnDesktop === 'left';

  return (
    <div className="relative pl-10 md:grid md:grid-cols-[minmax(0,1fr)_4.5rem_minmax(0,1fr)] md:items-center md:pl-0">
      {/* Mobile connector */}
      <span
        aria-hidden="true"
        className="absolute top-1/2 left-3 h-[2px] w-5 -translate-y-1/2 md:hidden"
        style={{ backgroundColor: 'rgba(229, 201, 159, 0.55)' }}
      />
      <span
        aria-hidden="true"
        className="absolute top-1/2 left-3 z-10 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 md:hidden"
        style={{
          backgroundColor: '#e5c99f',
          borderColor: '#2c2219',
        }}
      />

      {/* Desktop Left Column */}
      <div className="hidden md:flex md:justify-end">
        {isLeft && (
          <span
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#f3dcb8]"
            style={{
              backgroundColor: 'rgba(54, 39, 27, 0.92)',
              borderColor: 'rgba(229, 201, 159, 0.42)',
              boxShadow: '0 10px 24px -12px rgba(0, 0, 0, 0.7)',
            }}
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#e5c99f]"
            />
            {label}
          </span>
        )}
      </div>

      {/* Centered Spine Anchor + Horizontal Tick */}
      <div className="relative hidden h-full items-center justify-center md:flex">
        <span
          aria-hidden="true"
          className="h-[2px] flex-1"
          style={{
            backgroundColor: isLeft
              ? 'rgba(229, 201, 159, 0.5)'
              : 'transparent',
          }}
        />
        <span
          aria-hidden="true"
          className="z-10 h-4 w-4 shrink-0 rounded-full border-2"
          style={{
            backgroundColor: '#e5c99f',
            borderColor: '#2c2219',
            boxShadow: '0 0 0 4px rgba(229, 201, 159, 0.16)',
          }}
        />
        <span
          aria-hidden="true"
          className="h-[2px] flex-1"
          style={{
            backgroundColor: !isLeft
              ? 'rgba(229, 201, 159, 0.5)'
              : 'transparent',
          }}
        />
      </div>

      {/* Desktop Right Column + Mobile Pill */}
      <div className="flex items-center">
        <span
          className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#f3dcb8] md:hidden"
          style={{
            backgroundColor: 'rgba(54, 39, 27, 0.92)',
            borderColor: 'rgba(229, 201, 159, 0.42)',
            boxShadow: '0 10px 24px -12px rgba(0, 0, 0, 0.7)',
          }}
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#e5c99f]"
          />
          {label}
        </span>

        {!isLeft && (
          <span
            className="hidden items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#f3dcb8] md:inline-flex"
            style={{
              backgroundColor: 'rgba(54, 39, 27, 0.92)',
              borderColor: 'rgba(229, 201, 159, 0.42)',
              boxShadow: '0 10px 24px -12px rgba(0, 0, 0, 0.7)',
            }}
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#e5c99f]"
            />
            {label}
          </span>
        )}
      </div>
    </div>
  );
}

export function TimelineSection({ canReveal = true }) {
  return (
    <section
      id="timeline"
      className={`scroll-mt-24 w-full px-5 py-16 transition-opacity duration-500 sm:px-8 sm:py-24 lg:px-14 ${
        canReveal ? 'opacity-100' : 'opacity-95'
      }`}
      style={{
        background:
          'radial-gradient(circle at 50% 0%, rgba(166, 124, 74, 0.16), transparent 55%), #2c2219',
        borderTop: '1px solid rgba(216, 185, 138, 0.2)',
        borderBottom: '1px solid rgba(216, 185, 138, 0.2)',
      }}
    >
      <div className="mb-12 text-center sm:mb-16">
        <h2
          className="font-cursive text-[52px] font-normal leading-tight sm:text-[68px]"
          style={{ color: '#f5efe6' }}
        >
          Timeline
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#c7b399] sm:text-base">
          My academic journey, leadership roles, and hands-on experience from my
          first &ldquo;Hello World&rdquo; to building full-stack systems today.
        </p>
      </div>

      <div className="relative mx-auto max-w-5xl">
        {/* Continuous Mobile Vertical Spine */}
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-3 w-[2px] md:hidden"
          style={{ backgroundColor: 'rgba(229, 201, 159, 0.45)' }}
        />

        {/* Continuous Desktop Vertical Spine */}
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-1/2 hidden w-[2px] -translate-x-1/2 md:block"
          style={{ backgroundColor: 'rgba(229, 201, 159, 0.45)' }}
        />

        <div className="flex flex-col gap-7 md:gap-8">
          {TIMELINE_GROUPS.map((group) => (
            <React.Fragment key={group.id}>
              <SpineGroupHeader
                label={group.label}
                sideOnDesktop={group.sideOnDesktop}
              />

              {group.items.map((item, idx) => {
                const isRightOnDesktop = idx % 2 === 1;

                return (
                  <div
                    key={item.id}
                    className="relative pl-10 md:grid md:grid-cols-[minmax(0,1fr)_4.5rem_minmax(0,1fr)] md:items-center md:pl-0"
                  >
                    {/* Mobile horizontal connector + node */}
                    <span
                      aria-hidden="true"
                      className="absolute top-1/2 left-3 h-[2px] w-7 -translate-y-1/2 md:hidden"
                      style={{ backgroundColor: 'rgba(229, 201, 159, 0.45)' }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-1/2 left-3 z-10 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 md:hidden"
                      style={{
                        backgroundColor: item.active ? '#d8b07a' : '#2c2219',
                        borderColor: '#f5efe6',
                      }}
                    />

                    {/* Desktop Left Column */}
                    <div className="hidden md:block">
                      {!isRightOnDesktop && <GlassTimelineCard item={item} />}
                    </div>

                    {/* Desktop Center Axis */}
                    <div className="relative hidden h-full items-center justify-center md:flex">
                      <span
                        aria-hidden="true"
                        className="h-[2px] flex-1"
                        style={{
                          backgroundColor: !isRightOnDesktop
                            ? 'rgba(229, 201, 159, 0.5)'
                            : 'transparent',
                        }}
                      />
                      <span
                        aria-hidden="true"
                        className="z-10 h-3.5 w-3.5 shrink-0 rounded-full border-2"
                        style={{
                          backgroundColor: item.active ? '#d8b07a' : '#2c2219',
                          borderColor: '#f5efe6',
                          boxShadow: item.active
                            ? '0 0 0 4px rgba(216, 176, 122, 0.18)'
                            : 'none',
                        }}
                      />
                      <span
                        aria-hidden="true"
                        className="h-[2px] flex-1"
                        style={{
                          backgroundColor: isRightOnDesktop
                            ? 'rgba(229, 201, 159, 0.5)'
                            : 'transparent',
                        }}
                      />
                    </div>

                    {/* Desktop Right Column + Mobile Card */}
                    <div className="md:block">
                      <div className="md:hidden">
                        <GlassTimelineCard item={item} />
                      </div>
                      <div className="hidden md:block">
                        {isRightOnDesktop && <GlassTimelineCard item={item} />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}