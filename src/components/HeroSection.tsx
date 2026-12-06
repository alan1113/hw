import { ArrowRight, Users, Clock, EyeOff, MessageSquare } from 'lucide-react';

const QUICK_SPECS = [
  { icon: Users, label: 'Players', value: '8–18 (Std. 12)' },
  { icon: Clock, label: 'Playtime', value: '30–60 Min' },
  { icon: EyeOff, label: 'Mechanic', value: 'Hidden Roles' },
  { icon: MessageSquare, label: 'Core Skill', value: 'Social Deduction' },
];

export function HeroSection() {
  return (
    <section
      id="top"
      className="editorial-grid-bg relative overflow-hidden border-b border-[#1A1917]/12 bg-[#FAF7F2]"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#1A1917]/15 bg-white px-3.5 py-1 shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#B91C1C]" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#57534E]">
                Tabletop Guide · Social Deduction
              </span>
            </div>

            <h1 className="font-editorial text-4xl font-bold tracking-tight text-[#1A1917] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Werewolf: The Art of{' '}
              <span className="italic text-[#B91C1C]">Deception</span> &amp; Deduction
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#57534E] sm:text-lg">
              Known in Chinese as <strong className="font-semibold text-[#1A1917]">狼人殺 (Lángrénshā)</strong>,
              Werewolf is a classic social deduction game of hidden loyalties, midnight
              sabotage, and sharp daytime debate. Whether played as the freewheeling Western party
              classic <em className="font-editorial italic">The Werewolves of Millers Hollow</em> or
              the tightly structured <strong className="font-semibold text-[#1A1917]">12-player standard format</strong>,
              every round pits truth against persuasion.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#roles"
                className="inline-flex items-center gap-2 rounded-full bg-[#1A1917] px-6 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#B91C1C]"
              >
                Explore the Roles
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#traditions"
                className="inline-flex items-center gap-2 rounded-full border border-[#1A1917]/20 bg-white px-6 py-3 text-sm font-semibold text-[#1A1917] transition-colors hover:border-[#1A1917] hover:bg-[#F1ECE3]"
              >
                Compare Both Editions
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {QUICK_SPECS.map((spec) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-[#1A1917]/10 bg-white/90 p-3.5 shadow-xs"
                  >
                    <div className="flex items-center gap-1.5 text-[#57534E]">
                      <Icon className="h-3.5 w-3.5 text-[#B45309]" />
                      <span className="font-mono text-[10px] uppercase tracking-wider">
                        {spec.label}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#1A1917]">{spec.value}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Editorial tabletop diagram card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-[#1A1917]/15 bg-white p-6 shadow-[6px_6px_0px_0px_rgba(26,25,23,0.08)]">
              <div className="mb-4 flex items-center justify-between border-b border-[#1A1917]/10 pb-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-[#57534E]">
                  Fig. 01 · Asymmetry at the Table
                </span>
                <span className="rounded-md bg-[#F1ECE3] px-2 py-0.5 font-mono text-[11px] font-medium text-[#1A1917]">
                  12-Seat Circle
                </span>
              </div>

              <svg
                viewBox="0 0 360 320"
                className="mx-auto w-full max-w-[330px]"
                role="img"
                aria-label="Circular tabletop diagram showing 4 Werewolves, 4 Special Roles, and 4 Villagers seated around a central moon and sun emblem"
              >
                {/* Outer guide ring */}
                <circle
                  cx="180"
                  cy="160"
                  r="116"
                  fill="none"
                  stroke="#1A1917"
                  strokeOpacity="0.12"
                  strokeDasharray="4 6"
                  strokeWidth="1.5"
                />
                {/* Center tabletop medallion */}
                <circle cx="180" cy="160" r="56" fill="#FAF7F2" stroke="#1A1917" strokeWidth="1.5" />
                <path
                  d="M 180 104 A 56 56 0 0 1 180 216 Z"
                  fill="#1A1917"
                  fillOpacity="0.06"
                />
                <text
                  x="180"
                  y="153"
                  textAnchor="middle"
                  className="fill-[#1A1917] font-serif text-[13px] font-bold"
                >
                  DAY &amp; NIGHT
                </text>
                <text
                  x="180"
                  y="171"
                  textAnchor="middle"
                  className="fill-[#57534E] font-mono text-[9px] tracking-widest"
                >
                  4 · 4 · 4 BALANCE
                </text>

                {/* 12 seats around the circle: 4 Crimson (Wolves), 4 Indigo (Gods), 4 Sage (Villagers) */}
                {Array.from({ length: 12 }).map((_, i) => {
                  const angle = ((i * 30 - 90) * Math.PI) / 180;
                  const x = 180 + Math.cos(angle) * 116;
                  const y = 160 + Math.sin(angle) * 116;
                  const color =
                    i % 3 === 0 ? '#B91C1C' : i % 3 === 1 ? '#4338CA' : '#15803D';
                  const tag = i % 3 === 0 ? 'W' : i % 3 === 1 ? 'S' : 'V';

                  return (
                    <g key={i}>
                      <line
                        x1="180"
                        y1="160"
                        x2={x}
                        y2={y}
                        stroke={color}
                        strokeOpacity="0.18"
                        strokeWidth="1"
                      />
                      <circle
                        cx={x}
                        cy={y}
                        r="16"
                        fill="#FFFFFF"
                        stroke={color}
                        strokeWidth="2.2"
                      />
                      <text
                        x={x}
                        y={y + 4}
                        textAnchor="middle"
                        fill={color}
                        className="font-mono text-[10px] font-bold"
                      >
                        {tag}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#1A1917]/10 pt-4 text-center">
                <div className="rounded-lg bg-[#B91C1C]/8 px-2 py-2">
                  <span className="font-mono block text-xs font-bold text-[#B91C1C]">4 W</span>
                  <span className="text-[11px] font-medium text-[#57534E]">Werewolves</span>
                </div>
                <div className="rounded-lg bg-[#4338CA]/8 px-2 py-2">
                  <span className="font-mono block text-xs font-bold text-[#4338CA]">4 S</span>
                  <span className="text-[11px] font-medium text-[#57534E]">Special Roles</span>
                </div>
                <div className="rounded-lg bg-[#15803D]/8 px-2 py-2">
                  <span className="font-mono block text-xs font-bold text-[#15803D]">4 V</span>
                  <span className="text-[11px] font-medium text-[#57534E]">Villagers</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
