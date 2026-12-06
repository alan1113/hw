import { GLOSSARY_TERMS, STRATEGY_GUIDES } from '../data/werewolfData';
import { BookOpen, Compass } from 'lucide-react';

const BADGE_CLASSES = {
  sage: 'bg-[#15803D]/10 text-[#15803D] border-[#15803D]/25',
  indigo: 'bg-[#4338CA]/10 text-[#4338CA] border-[#4338CA]/25',
  crimson: 'bg-[#B91C1C]/10 text-[#B91C1C] border-[#B91C1C]/25',
};

export function StrategyAndGlossary() {
  return (
    <section id="strategy" className="border-b border-[#1A1917]/12 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Glossary */}
          <div className="lg:col-span-6">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
              05 / Table Vocabulary
            </span>
            <div className="mt-2 flex items-center gap-2.5">
              <BookOpen className="h-6 w-6 text-[#1A1917]" />
              <h2 className="font-editorial text-3xl font-bold tracking-tight text-[#1A1917]">
                Essential Werewolf Terms
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
              Many iconic Werewolf expressions come directly from competitive Chinese tables—here is
              what players mean when you hear them translated into English.
            </p>

            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              {GLOSSARY_TERMS.map((item) => (
                <article
                  key={item.term}
                  className="rounded-xl border border-[#1A1917]/12 bg-[#FAF7F2] p-4"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-editorial text-lg font-bold text-[#1A1917]">{item.term}</h3>
                  </div>
                  <span className="font-mono block text-[11px] font-medium text-[#B45309]">
                    {item.originTerm}
                  </span>
                  <p className="mt-2 text-xs leading-relaxed text-[#1A1917]">{item.definition}</p>
                  <p className="mt-2 border-t border-[#1A1917]/10 pt-2 text-[11px] italic text-[#57534E]">
                    {item.example}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* 3-Faction Playbook */}
          <div className="lg:col-span-6">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
              06 / Beginner Playbook
            </span>
            <div className="mt-2 flex items-center gap-2.5">
              <Compass className="h-6 w-6 text-[#1A1917]" />
              <h2 className="font-editorial text-3xl font-bold tracking-tight text-[#1A1917]">
                Winning by Faction
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
              Whether you draw a humble Villager card or wake up beneath the full moon, strong
              fundamentals matter more than dramatic acting.
            </p>

            <div className="mt-6 space-y-4">
              {STRATEGY_GUIDES.map((guide) => (
                <div
                  key={guide.factionName}
                  className="rounded-2xl border border-[#1A1917]/12 bg-[#FAF7F2] p-5"
                >
                  <span
                    className={`inline-block rounded-full border px-3 py-0.5 font-mono text-[11px] font-semibold ${BADGE_CLASSES[guide.badgeColor]}`}
                  >
                    {guide.factionName}
                  </span>
                  <h3 className="font-editorial mt-2.5 text-lg font-bold text-[#1A1917]">
                    {guide.headline}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {guide.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#57534E]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1A1917]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
