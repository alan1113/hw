import { ArrowRight, Users, Clock, EyeOff, MessageSquare } from 'lucide-react';
import { HeroCardFan } from './HeroCardFan';

const QUICK_SPECS = [
  { icon: Users, label: 'Players', value: '12 Standard' },
  { icon: Clock, label: 'Playtime', value: '30–60 Min' },
  { icon: EyeOff, label: 'Mechanic', value: 'Hidden Roles' },
  { icon: MessageSquare, label: 'Core Skill', value: 'Logic & Bluffing' },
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
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#1A1917]/15 bg-white px-3.5 py-1.5 shadow-xs">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#B91C1C]" />
              <span className="font-mono text-[11px] font-semibold uppercase leading-none tracking-[0.16em] text-[#57534E]">
                Tabletop Guide · 12-Player Edition
              </span>
            </div>

            <h1 className="font-editorial text-4xl font-bold tracking-tight text-[#1A1917] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Werewolf: The Art of{' '}
              <span className="italic text-[#B91C1C]">Deception</span> &amp; Deduction
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#57534E] sm:text-lg">
              Werewolf is a high-stakes social deduction game of hidden loyalties, midnight
              eliminations, and structured daytime debate. Originating from European party roots,
              the modern{' '}
              <strong className="font-semibold text-[#1A1917]">
                12-player format popular across the Chinese-speaking world
              </strong>{' '}
              turns every round into a sharp courtroom battle between four hidden Werewolves, four
              Special Roles, and four Villagers.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#roles"
                className="inline-flex items-center gap-2 rounded-full bg-[#1A1917] px-6 py-3 text-sm font-semibold leading-none text-[#FAF7F2] transition-colors hover:bg-[#B91C1C]"
              >
                <span>Explore the Roles</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </a>
              <a
                href="#setup"
                className="inline-flex items-center gap-2 rounded-full border border-[#1A1917]/20 bg-white px-6 py-3 text-sm font-semibold text-[#1A1917] transition-colors hover:border-[#1A1917] hover:bg-[#F1ECE3]"
              >
                How the 12-Player Rules Work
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
                      <Icon className="h-3.5 w-3.5 shrink-0 text-[#B45309]" />
                      <span className="font-mono text-[10px] uppercase leading-none tracking-wider">
                        {spec.label}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#1A1917]">{spec.value}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Editorial signature role deck showcase */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-[#1A1917]/15 bg-white p-6 shadow-[6px_6px_0px_0px_rgba(26,25,23,0.08)]">
              <HeroCardFan />

              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#1A1917]/10 pt-4 text-center">
                <div className="rounded-lg bg-[#B91C1C]/8 px-2 py-2">
                  <span className="font-mono block text-xs font-bold text-[#B91C1C]">4</span>
                  <span className="text-[11px] font-medium text-[#57534E]">Werewolves</span>
                </div>
                <div className="rounded-lg bg-[#4338CA]/8 px-2 py-2">
                  <span className="font-mono block text-xs font-bold text-[#4338CA]">4</span>
                  <span className="text-[11px] font-medium text-[#57534E]">Special Roles</span>
                </div>
                <div className="rounded-lg bg-[#15803D]/8 px-2 py-2">
                  <span className="font-mono block text-xs font-bold text-[#15803D]">4</span>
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
