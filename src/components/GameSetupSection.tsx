import { SETUP_PILLARS } from '../data/werewolfData';
import { ShieldAlert, History } from 'lucide-react';

export function GameSetupSection() {
  return (
    <section id="setup" className="border-b border-[#1A1917]/12 bg-[#FAF7F2] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
            02 / Setup &amp; Core Rules
          </span>
          <h2 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-[#1A1917] sm:text-4xl">
            How the Taiwanese 12-Player Table Works
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#57534E]">
            Instead of freeform house rules, a standard Taiwanese Werewolf match follows four core
            structural pillars that reward careful logic, vote tracking, and role discipline.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {SETUP_PILLARS.map((pillar) => (
            <article
              key={pillar.title}
              className="flex flex-col justify-between rounded-2xl border border-[#1A1917]/12 bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[#1A1917]/10 pb-3">
                  <h3 className="font-editorial text-xl font-bold text-[#1A1917]">
                    {pillar.title}
                  </h3>
                  <span className="shrink-0 rounded-full bg-[#F1ECE3] px-3 py-1 font-mono text-[11px] font-semibold text-[#1A1917]">
                    {pillar.tag}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#1A1917]">{pillar.description}</p>
              </div>

              <div className="mt-5 flex items-start gap-2 rounded-xl border border-[#1A1917]/8 bg-[#FAF7F2] p-3.5">
                <History className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" />
                <p className="text-xs leading-relaxed text-[#57534E]">
                  <strong className="font-semibold text-[#1A1917]">Western Context: </strong>
                  {pillar.backgroundNote}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Visual Win-Condition Banner */}
        <div className="mt-8 rounded-2xl border border-[#1A1917]/15 bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
                <ShieldAlert className="h-4 w-4" />
                Win Condition · Side Elimination Rule
              </div>
              <h3 className="font-editorial mt-2 text-2xl font-bold text-[#1A1917]">
                Eliminate All Wolves — or Wipe Out One Good Side
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                The Good faction wins only when all <strong className="text-[#1A1917]">4 Werewolves</strong>{' '}
                are eliminated. The Werewolves win immediately once either{' '}
                <span className="font-semibold text-[#15803D]">all 4 Villagers</span> <em>or</em>{' '}
                <span className="font-semibold text-[#4338CA]">all 4 Special Roles</span> are gone—even
                if the other Good group remains untouched.
              </p>
            </div>

            <div className="w-full max-w-md space-y-3">
              <div className="flex h-10 w-full overflow-hidden rounded-xl border border-[#1A1917]/15 font-mono text-xs font-bold text-white">
                <div className="flex w-1/3 items-center justify-center bg-[#B91C1C]">
                  4 Wolves
                </div>
                <div className="flex w-1/3 items-center justify-center bg-[#4338CA]">
                  4 Special
                </div>
                <div className="flex w-1/3 items-center justify-center bg-[#15803D]">
                  4 Villagers
                </div>
              </div>
              <div className="flex justify-between font-mono text-[11px] text-[#57534E]">
                <span>Good wins: 0 Wolves left</span>
                <span>Wolves win: 0 Special OR 0 Villagers</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
