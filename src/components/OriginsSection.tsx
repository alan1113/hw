import { TIMELINE_EVENTS } from '../data/werewolfData';

export function OriginsSection() {
  return (
    <section id="origins" className="border-b border-[#1A1917]/12 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
            01 / Background &amp; Evolution
          </span>
          <h2 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-[#1A1917] sm:text-4xl">
            From Party Classic to Competitive 12-Player Format
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#57534E]">
            While Werewolf traces its roots to the 1986 classroom game{' '}
            <em className="font-editorial italic">Mafia</em> and the 2001 European release{' '}
            <em className="font-editorial italic">The Werewolves of Millers Hollow</em>, the
            tabletop and broadcast scene across the Chinese-speaking world transformed that loose
            party foundation into the disciplined 12-player game explored throughout this guide.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {TIMELINE_EVENTS.map((item, idx) => {
            const isHighlighted = idx === TIMELINE_EVENTS.length - 1;
            return (
              <article
                key={item.year}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 transition-transform hover:-translate-y-0.5 ${
                  isHighlighted
                    ? 'border-[#1A1917] bg-[#FAF7F2] shadow-[4px_4px_0px_0px_rgba(26,25,23,0.1)]'
                    : 'border-[#1A1917]/12 bg-[#FAF7F2]/65'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono rounded-md px-2.5 py-1 text-xs font-semibold ${
                        isHighlighted
                          ? 'bg-[#B91C1C] text-white'
                          : 'bg-[#1A1917] text-[#FAF7F2]'
                      }`}
                    >
                      {item.year}
                    </span>
                    <span className="font-mono text-[11px] text-[#57534E]">0{idx + 1}</span>
                  </div>
                  <h3 className="font-editorial mt-4 text-xl font-bold text-[#1A1917]">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs font-medium text-[#B91C1C]">
                    {item.subtitle} · {item.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#57534E]">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
