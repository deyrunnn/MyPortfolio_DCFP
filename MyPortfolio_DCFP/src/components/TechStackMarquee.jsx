import React from 'react';

const TECH_STACK = [
  { name: 'HTML5', icon: 'devicon-html5-plain colored' },
  { name: 'CSS3', icon: 'devicon-css3-plain colored' },
  { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
  { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-original colored' },
  { name: 'PHP', icon: 'devicon-php-plain colored' },
  { name: 'Python', icon: 'devicon-python-plain colored' },
  { name: 'Java', icon: 'devicon-java-plain colored' },
  { name: 'C++', icon: 'devicon-cplusplus-plain colored' },
  { name: 'C#', icon: 'devicon-csharp-plain colored' },
  { name: 'ASP.NET', icon: 'devicon-dot-net-plain colored' },
  { name: 'React JS', icon: 'devicon-react-original colored' },
  { name: 'MongoDB', icon: 'devicon-mongodb-plain colored' },
  { name: 'MySQL', icon: 'devicon-mysql-plain colored' },
  { name: 'NoSQL', icon: 'devicon-redis-plain colored' },
  { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored' },
  { name: 'Postman API', icon: 'devicon-postman-plain colored' },
];

export function TechStackMarquee() {
  return (
    <div className="relative z-20 -mt-8 w-full sm:-mt-9">
      <div
        aria-label="Tech Stack"
        className="marquee-bar marquee-viewport w-full py-3.5 sm:py-4"
      >
        <div className="marquee-track">
          {[...TECH_STACK, ...TECH_STACK].map((tech, idx) => (
            <div
              key={`${tech.name}-${idx}`}
              title={tech.name}
              aria-label={tech.name}
              className="tech-icon-chip flex items-center justify-center px-5 sm:px-7"
            >
              <i className={`${tech.icon} text-[24px] sm:text-[28px]`} aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}