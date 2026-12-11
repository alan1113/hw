import { AUTHOR_INFO } from '../data/werewolfData';
import { ArrowUp, Moon } from 'lucide-react';

export function Footer() {
  const fields = [
    { label: 'Course', value: AUTHOR_INFO.course },
    { label: 'Instructor', value: AUTHOR_INFO.instructor },
    { label: 'Semester', value: AUTHOR_INFO.semester },
  ];

  return (
    <footer className="bg-[#1A1917] py-12 text-[#FAF7F2]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/12 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-white/10">
                <Moon className="h-4 w-4 text-[#FAF7F2]" />
              </span>
              <span className="font-editorial text-lg font-bold">Werewolf Field Guide</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              An English tabletop introduction focused on the 12-player Werewolf format popularized
              across the Chinese-speaking world, tracing its evolution from classic social
              deduction roots into a tightly balanced game of logic and persuasion.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white/55">
              References
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>
                Dimitry Davidoff — <em>Mafia</em> (1986)
              </li>
              <li>
                Andrew Plotkin — <em>Werewolf</em> (1997)
              </li>
              <li>
                P. des Pallières &amp; H. Marly — <em>The Werewolves of Millers Hollow</em> (2001)
              </li>
            </ul>
          </div>

          {/* Reserved Assignment & Author Info Slot */}
          <div className="md:col-span-4">
            <div className="rounded-xl border border-white/15 bg-white/5 p-4">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
                Assignment Information
              </h3>
              <dl className="mt-3 space-y-2 text-xs">
                <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-1.5">
                  <dt className="font-mono text-white/55">Authors</dt>
                  <dd className="text-right font-medium text-white/90">
                    {AUTHOR_INFO.authors.map((author) => (
                      <div key={author}>{author}</div>
                    ))}
                  </dd>
                </div>
                {fields.map((field) => (
                  <div
                    key={field.label}
                    className="flex items-center justify-between gap-4 border-b border-white/8 pb-1.5 last:border-b-0 last:pb-0"
                  >
                    <dt className="font-mono text-white/55">{field.label}</dt>
                    <dd className="text-right font-medium text-white/90">
                      {field.value.trim() ? field.value : '—'}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-white/55 sm:flex-row">
          <p className="font-mono">
            Werewolf 12-Player English Editorial Guide · Built with React &amp; Tailwind CSS
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 font-mono text-xs leading-none text-white/85 transition-colors hover:bg-white hover:text-[#1A1917]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>
      </div>
    </footer>
  );
}
