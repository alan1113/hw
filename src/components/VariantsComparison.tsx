import { useState } from 'react';
import { VARIANT_COMPARISONS } from '../data/werewolfData';
import { Scale, Sparkles, ShieldAlert } from 'lucide-react';

export function VariantsComparison() {
  const [highlightMode, setHighlightMode] = useState<'both' | 'western' | 'standard12'>('both');

  return (
    <section id="traditions" className="border-b border-[#1A1917]/12 bg-[#FAF7F2] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
              02 / Two Classic Traditions
            </span>
            <h2 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-[#1A1917] sm:text-4xl">
              Western Classic vs. 12-Player Standard
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#57534E]">
              When English speakers say &ldquo;Werewolf,&rdquo; they usually picture{' '}
              <em className="font-editorial italic">The Werewolves of Millers Hollow</em>. In
              Taiwan and East Asia, &ldquo;狼人殺&rdquo; refers to a more structured, logic-heavy
              12-player format. Both share the same heart—but play very differently.
            </p>
          </div>

          <div
            className="inline-flex shrink-0 rounded-full border border-[#1A1917]/15 bg-white p-1"
            role="group"
            aria-label="Highlight tradition"
          >
            {[
              { id: 'both', label: 'Compare Both' },
              { id: 'western', label: 'Focus: Western' },
              { id: 'standard12', label: 'Focus: 12-Player' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setHighlightMode(tab.id as typeof highlightMode)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  highlightMode === tab.id
                    ? 'bg-[#1A1917] text-[#FAF7F2]'
                    : 'text-[#57534E] hover:text-[#1A1917]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Cards */}
        <div className="mt-10 grid gap-5">
          {VARIANT_COMPARISONS.map((row) => (
            <div
              key={row.dimension}
              className="rounded-2xl border border-[#1A1917]/12 bg-white p-5 shadow-xs sm:p-6"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#1A1917]/10 pb-3">
                <h3 className="font-editorial text-lg font-bold text-[#1A1917]">
                  {row.dimension}
                </h3>
                <span className="font-mono text-xs text-[#B45309]">{row.takeaway}</span>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div
                  className={`rounded-xl border p-4 transition-opacity ${
                    highlightMode === 'standard12'
                      ? 'border-[#1A1917]/8 bg-[#FAF7F2]/50 opacity-45'
                      : 'border-[#B45309]/25 bg-[#FAF7F2]'
                  }`}
                >
                  <div className="mb-2 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#B45309]" />
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#B45309]">
                      Western Classic (Millers Hollow)
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#1A1917]">{row.westernClassic}</p>
                </div>

                <div
                  className={`rounded-xl border p-4 transition-opacity ${
                    highlightMode === 'western'
                      ? 'border-[#1A1917]/8 bg-[#FAF7F2]/50 opacity-45'
                      : 'border-[#4338CA]/25 bg-[#F8F8FD]'
                  }`}
                >
                  <div className="mb-2 flex items-center gap-2">
                    <Scale className="h-4 w-4 text-[#4338CA]" />
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4338CA]">
                      Asian 12-Player Standard (狼人殺)
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#1A1917]">{row.standard12}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Visual Win-Condition Explainer */}
        <div className="mt-10 rounded-2xl border border-[#1A1917]/15 bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
                <ShieldAlert className="h-4 w-4" />
                Crucial Rule Difference · Win Conditions
              </div>
              <h3 className="font-editorial mt-2 text-2xl font-bold text-[#1A1917]">
                Total Elimination vs. Side Elimination (屠邊)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                In <strong className="text-[#1A1917]">Western Classic</strong>, Werewolves usually
                must wipe out every single good player. In{' '}
                <strong className="text-[#1A1917]">12-Player Standard</strong>, Werewolves win the
                instant either <span className="font-semibold text-[#15803D]">all 4 Villagers</span>{' '}
                <em>or</em>{' '}
                <span className="font-semibold text-[#4338CA]">all 4 Special Roles</span> are
                eliminated—making role concealment a life-or-death puzzle.
              </p>
            </div>

            <div className="w-full max-w-md space-y-3">
              <div className="flex h-10 w-full overflow-hidden rounded-xl border border-[#1A1917]/15 font-mono text-xs font-bold text-white">
                <div className="flex w-1/3 items-center justify-center bg-[#B91C1C]">
                  4 Wolves
                </div>
                <div className="flex w-1/3 items-center justify-center bg-[#4338CA]">
                  4 Gods
                </div>
                <div className="flex w-1/3 items-center justify-center bg-[#15803D]">
                  4 Villagers
                </div>
              </div>
              <div className="flex justify-between font-mono text-[11px] text-[#57534E]">
                <span>Good wins: All 4 Wolves out</span>
                <span>Wolves win: 0 Gods OR 0 Villagers</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
