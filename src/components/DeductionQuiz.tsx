import { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/werewolfData';
import { CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react';

export function DeductionQuiz() {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = QUIZ_QUESTIONS.reduce((sum, q) => {
    return sum + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  return (
    <section id="quiz" className="border-b border-[#1A1917]/12 bg-[#FAF7F2] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
              07 / Rules &amp; Logic Check
            </span>
            <h2 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-[#1A1917] sm:text-4xl">
              Test Your Deduction
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              Think you&apos;re ready to take a seat at the table? Solve these four classic rule
              scenarios.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1A1917]/15 bg-white px-4 py-1.5 font-mono text-xs font-semibold text-[#1A1917]">
              <Award className="h-4 w-4 text-[#B45309]" />
              Score: {correctCount} / {QUIZ_QUESTIONS.length}
            </div>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#1A1917]/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#57534E] transition-colors hover:text-[#1A1917]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="mt-8 space-y-5">
          {QUIZ_QUESTIONS.map((q, qIdx) => {
            const selected = answers[q.id];
            const isAnswered = selected !== undefined;

            return (
              <div
                key={q.id}
                className="rounded-2xl border border-[#1A1917]/12 bg-white p-5 shadow-xs sm:p-6"
              >
                <div className="flex items-start gap-3">
                  <span className="font-mono flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1A1917] text-xs font-bold text-[#FAF7F2]">
                    Q{qIdx + 1}
                  </span>
                  <p className="text-base font-semibold leading-snug text-[#1A1917]">
                    {q.scenario}
                  </p>
                </div>

                <div className="mt-4 space-y-2.5 sm:pl-10">
                  {q.options.map((option, optIdx) => {
                    const isChoice = selected === optIdx;
                    const isCorrect = optIdx === q.correctIndex;

                    let buttonStyle =
                      'border-[#1A1917]/15 bg-[#FAF7F2]/60 text-[#1A1917] hover:border-[#1A1917]/40 hover:bg-[#FAF7F2]';

                    if (isAnswered) {
                      if (isCorrect) {
                        buttonStyle = 'border-[#15803D] bg-[#15803D]/10 text-[#15803D]';
                      } else if (isChoice) {
                        buttonStyle = 'border-[#B91C1C] bg-[#B91C1C]/10 text-[#B91C1C]';
                      } else {
                        buttonStyle = 'border-[#1A1917]/10 bg-white text-[#57534E] opacity-60';
                      }
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${buttonStyle}`}
                      >
                        <span>{option}</span>
                        {isAnswered && isCorrect && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803D]" />
                        )}
                        {isAnswered && isChoice && !isCorrect && (
                          <XCircle className="h-4 w-4 shrink-0 text-[#B91C1C]" />
                        )}
                      </button>
                    );
                  })}

                  {isAnswered && (
                    <div className="mt-3 rounded-xl border border-[#1A1917]/10 bg-[#FAF7F2] p-3.5 text-sm leading-relaxed text-[#57534E]">
                      <strong className="font-semibold text-[#1A1917]">Explanation: </strong>
                      {q.explanation}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
