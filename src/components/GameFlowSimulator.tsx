import { useState } from 'react';
import { GAME_PHASES } from '../data/werewolfData';
import { Moon, Sun, Award, ChevronLeft, ChevronRight, Volume2, Info } from 'lucide-react';

export function GameFlowSimulator() {
  const [stepIndex, setStepIndex] = useState(0);
  const currentStep = GAME_PHASES[stepIndex];
  const isNight = currentStep.phase === 'night';
  const isDayOneOnly = Boolean(currentStep.isDayOneOnly);

  return (
    <section id="flow" className="border-b border-[#1A1917]/12 bg-[#FAF7F2] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
            04 / Round-by-Round Walkthrough
          </span>
          <h2 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-[#1A1917] sm:text-4xl">
            How a Complete Night &amp; Day Unfolds
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#57534E]">
            Step through a full 12-player round from midnight to dusk. Watch how the Moderator
            coordinates secret night actions in fixed sequence before sunlight turns the circle into
            a structured debate.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Stepper rail */}
          <div className="space-y-2 lg:col-span-5">
            {GAME_PHASES.map((step, idx) => {
              const active = idx === stepIndex;
              const stepIsNight = step.phase === 'night';
              const stepIsSpecial = Boolean(step.isDayOneOnly);

              const cardStyle = stepIsSpecial
                ? active
                  ? 'border-[#4338CA] bg-[#F8F8FD] shadow-[3px_3px_0px_0px_rgba(67,56,202,0.16)]'
                  : 'border-[#4338CA]/30 bg-[#F8F8FD]/75 hover:border-[#4338CA]/60 hover:bg-[#F8F8FD]'
                : active
                  ? 'border-[#1A1917] bg-white shadow-[3px_3px_0px_0px_rgba(26,25,23,0.1)]'
                  : 'border-[#1A1917]/10 bg-white/60 hover:bg-white';

              const iconStyle = stepIsSpecial
                ? active
                  ? 'bg-[#4338CA] text-white'
                  : 'bg-[#4338CA]/12 text-[#4338CA]'
                : stepIsNight
                  ? active
                    ? 'bg-[#1A1917] text-[#FAF7F2]'
                    : 'bg-[#1A1917]/8 text-[#1A1917]'
                  : active
                    ? 'bg-[#B45309] text-white'
                    : 'bg-[#B45309]/12 text-[#B45309]';

              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setStepIndex(idx)}
                  className={`flex w-full items-center gap-3.5 rounded-xl border px-4 py-3 text-left transition-all ${cardStyle}`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${iconStyle}`}
                  >
                    {stepIsSpecial ? (
                      <Award className="h-4 w-4" />
                    ) : stepIsNight ? (
                      <Moon className="h-4 w-4" />
                    ) : (
                      <Sun className="h-4 w-4" />
                    )}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-[10px] font-semibold uppercase leading-none tracking-wider ${
                          stepIsSpecial ? 'text-[#4338CA]' : 'text-[#57534E]'
                        }`}
                      >
                        {step.stepNumber}
                      </span>
                      {stepIsSpecial && (
                        <span className="rounded-full bg-[#4338CA]/12 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase leading-none tracking-wider text-[#4338CA]">
                          Day 1 Only
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-sm font-semibold text-[#1A1917]">
                      {step.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Card */}
          <div className="lg:col-span-7">
            <div
              className={`flex h-full flex-col justify-between rounded-2xl border bg-white p-6 shadow-[6px_6px_0px_0px_rgba(26,25,23,0.08)] sm:p-8 ${
                isDayOneOnly ? 'border-[#4338CA]/35' : 'border-[#1A1917]/15'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1A1917]/10 pb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-xs font-semibold leading-none ${
                      isDayOneOnly
                        ? 'bg-[#4338CA] text-white'
                        : isNight
                          ? 'bg-[#1A1917] text-[#FAF7F2]'
                          : 'bg-[#B45309]/12 text-[#B45309]'
                    }`}
                  >
                    {isDayOneOnly ? (
                      <Award className="h-3.5 w-3.5 shrink-0" />
                    ) : isNight ? (
                      <Moon className="h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <Sun className="h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>
                      {isDayOneOnly
                        ? 'Day 1 Special'
                        : isNight
                          ? 'Night Phase'
                          : 'Day Phase'}{' '}
                      · {currentStep.stepNumber}
                    </span>
                  </span>

                  <span
                    className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${
                      isDayOneOnly
                        ? 'border-[#4338CA]/25 bg-[#F8F8FD] text-[#4338CA]'
                        : 'border-[#1A1917]/15 bg-[#FAF7F2] text-[#57534E]'
                    }`}
                  >
                    {isDayOneOnly ? 'Day 1 Opening Event' : '12-Player Sequence'}
                  </span>
                </div>

                <h3 className="font-editorial mt-5 text-2xl font-bold text-[#1A1917] sm:text-3xl">
                  {currentStep.title}
                </h3>

                {/* Moderator callout */}
                <div className="mt-5 rounded-xl border border-[#1A1917]/12 bg-[#FAF7F2] p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#57534E]">
                    <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#B91C1C]" />
                    <span className="leading-none">Moderator Narration</span>
                  </div>
                  <p className="font-editorial mt-1.5 text-base italic text-[#1A1917]">
                    {currentStep.moderatorLine}
                  </p>
                </div>

                <p className="mt-5 text-base leading-relaxed text-[#57534E]">
                  {currentStep.explanation}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-[#1A1917]">
                    Active Participants:
                  </span>
                  {currentStep.activeRoles.map((role) => (
                    <span
                      key={role}
                      className="rounded-md bg-[#F1ECE3] px-2.5 py-1 font-mono text-xs font-medium text-[#1A1917]"
                    >
                      {role}
                    </span>
                  ))}
                </div>

                <div className="mt-5 rounded-xl border border-[#4338CA]/20 bg-[#F8F8FD] p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4338CA]">
                    <Info className="h-3.5 w-3.5 shrink-0" />
                    <span className="leading-none">Rule Detail</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#1A1917]">
                    {currentStep.ruleNote}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#1A1917]/10 pt-5">
                <button
                  type="button"
                  onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                  disabled={stepIndex === 0}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#1A1917]/20 px-4 py-2 text-xs font-semibold leading-none text-[#1A1917] transition-colors hover:bg-[#F1ECE3] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4 shrink-0" />
                  <span>Previous Step</span>
                </button>

                <span className="font-mono text-xs text-[#57534E]">
                  Step {stepIndex + 1} / {GAME_PHASES.length}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setStepIndex((prev) => Math.min(GAME_PHASES.length - 1, prev + 1))
                  }
                  disabled={stepIndex === GAME_PHASES.length - 1}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1A1917] px-4 py-2 text-xs font-semibold leading-none text-[#FAF7F2] transition-colors hover:bg-[#B91C1C] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <span>Next Step</span>
                  <ChevronRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
