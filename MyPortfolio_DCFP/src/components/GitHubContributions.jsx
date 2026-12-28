import React, { useEffect, useMemo, useState } from 'react';

function getDotStyle(level) {
  switch (Number(level) || 0) {
    case 0:
      return {
        r: 1.7,
        fill: 'rgba(44, 34, 25, 0.16)',
      };
    case 1:
      return {
        r: 2.9,
        fill: 'rgba(122, 86, 44, 0.45)',
      };
    case 2:
      return {
        r: 3.6,
        fill: 'rgba(122, 86, 44, 0.72)',
      };
    case 3:
      return {
        r: 4.2,
        fill: '#5c3f21',
      };
    default:
      return {
        r: 4.8,
        fill: '#2c2219',
      };
  }
}

export function GitHubContributions({
  username = 'deyrunnn',
  sectionNumber = '07',
}) {
  const [contributions, setContributions] = useState([]);
  const [totalLastYear, setTotalLastYear] = useState(null);
  const [status, setStatus] = useState('loading'); // 'loading' | 'ready' | 'error'

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');

    fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(
        username
      )}?y=last`
    )
      .then((res) => {
        if (!res.ok) throw new Error('GitHub contributions fetch failed');
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        const list = Array.isArray(data?.contributions)
          ? data.contributions
          : [];
        const total =
          typeof data?.total?.lastYear === 'number'
            ? data.total.lastYear
            : list.reduce((sum, item) => sum + (Number(item.count) || 0), 0);

        setContributions(list);
        setTotalLastYear(total);
        setStatus('ready');
      })
      .catch(() => {
        if (cancelled) return;
        setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [username]);

  const weeks = useMemo(() => {
    if (!contributions.length) return [];
    const slice = contributions.slice(-371); // up to 53 weeks * 7 days
    const grouped = [];
    for (let i = 0; i < slice.length; i += 7) {
      grouped.push(slice.slice(i, i + 7));
    }
    return grouped;
  }, [contributions]);

  const cellSize = 14;
  const paddingX = 4;
  const paddingY = 8;
  const svgWidth = Math.max(weeks.length * cellSize + paddingX * 2, 120);
  const svgHeight = 7 * cellSize + paddingY * 2;

  return (
    <section
      id="github"
      className="scroll-mt-24 w-full px-5 py-16 sm:px-8 sm:py-20 lg:px-14"
      style={{
        backgroundColor: '#f5efe6',
        borderTop: '1px solid rgba(44, 34, 25, 0.12)',
      }}
    >
      <div className="mx-auto max-w-5xl">
        {/* Header Row */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3 font-mono text-xs tracking-[0.18em] text-[#6b5642] sm:text-sm">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[#7a562c]">{sectionNumber}</span>
            <span>—</span>
            <span className="lowercase text-[#2c2219]">github</span>
          </div>

          <a
            href={`https://github.com/${encodeURIComponent(username)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="uppercase text-[#6b5642] transition-colors hover:text-[#2c2219]"
          >
            @{username} ↗
          </a>
        </div>

        {/* Dot-Matrix Heatmap (no container) */}
        <div className="overflow-x-auto pb-2">
          {status === 'loading' && (
            <div className="py-10 text-center font-mono text-xs tracking-[0.16em] text-[#6b5642]">
              LOADING CONTRIBUTIONS...
            </div>
          )}

          {status === 'error' && (
            <div className="flex flex-col items-center justify-center gap-2 py-8 text-center font-mono text-xs tracking-[0.14em] text-[#6b5642]">
              <span>COULD NOT LOAD LIVE GRAPH FOR @{username}</span>
              <a
                href={`https://github.com/${encodeURIComponent(username)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#7a562c] underline underline-offset-4"
              >
                OPEN GITHUB PROFILE ↗
              </a>
            </div>
          )}

          {status === 'ready' && weeks.length > 0 && (
            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              className="block h-auto w-full min-w-[680px]"
              role="img"
              aria-label={`GitHub contribution dot matrix for ${username}`}
            >
              {weeks.map((week, weekIndex) =>
                week.map((day, dayIndex) => {
                  const { r, fill } = getDotStyle(day.level);
                  const cx = paddingX + weekIndex * cellSize + cellSize / 2;
                  const cy = paddingY + dayIndex * cellSize + cellSize / 2;

                  return (
                    <circle
                      key={day.date || `${weekIndex}-${dayIndex}`}
                      cx={cx}
                      cy={cy}
                      r={r}
                      fill={fill}
                    >
                      <title>
                        {`${day.date}: ${day.count} contribution${
                          day.count === 1 ? '' : 's'
                        }`}
                      </title>
                    </circle>
                  );
                })
              )}
            </svg>
          )}
        </div>

        {/* Footer Counter */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#6b5642] sm:text-xs">
          <span>
            {totalLastYear !== null
              ? `${totalLastYear.toLocaleString()} CONTRIBUTIONS IN THE LAST YEAR`
              : 'CONTRIBUTIONS IN THE LAST YEAR'}
          </span>
        </div>
      </div>
    </section>
  );
}