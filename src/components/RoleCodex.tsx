import { useMemo, useState } from 'react';
import { ROLES, type EditionTag, type Faction, type RoleProfile } from '../data/werewolfData';
import { RoleIcon } from './RoleIcon';
import { Lightbulb, AlertTriangle, Clock3 } from 'lucide-react';

type FilterOption = 'all' | 'both' | 'standard-12' | 'western' | 'werewolf';

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All Roles (10)' },
  { id: 'both', label: 'Shared Core' },
  { id: 'standard-12', label: '12-Player Exclusive' },
  { id: 'western', label: 'Western Exclusive' },
  { id: 'werewolf', label: 'Werewolf Pack' },
];

const FACTION_STYLES: Record<
  Faction,
  { badge: string; border: string; iconBg: string; label: string }
> = {
  special: {
    badge: 'bg-[#4338CA]/10 text-[#4338CA]',
    border: 'border-[#4338CA]/25',
    iconBg: 'bg-[#4338CA] text-white',
    label: 'Special Role',
  },
  village: {
    badge: 'bg-[#15803D]/10 text-[#15803D]',
    border: 'border-[#15803D]/25',
    iconBg: 'bg-[#15803D] text-white',
    label: 'Townsfolk',
  },
  werewolf: {
    badge: 'bg-[#B91C1C]/10 text-[#B91C1C]',
    border: 'border-[#B91C1C]/25',
    iconBg: 'bg-[#B91C1C] text-white',
    label: 'Werewolf',
  },
  neutral: {
    badge: 'bg-[#B45309]/10 text-[#B45309]',
    border: 'border-[#B45309]/25',
    iconBg: 'bg-[#B45309] text-white',
    label: 'Special / Overlay',
  },
};

function editionLabel(edition: EditionTag): string {
  if (edition === 'both') return 'Both Editions';
  if (edition === 'standard-12') return '12-Player Standard';
  return 'Western Classic';
}

export function RoleCodex() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [selectedRoleId, setSelectedRoleId] = useState<string>('seer');

  const filteredRoles = useMemo(() => {
    return ROLES.filter((role) => {
      if (activeFilter === 'all') return true;
      if (activeFilter === 'werewolf') return role.faction === 'werewolf';
      return role.edition === activeFilter;
    });
  }, [activeFilter]);

  const activeRole: RoleProfile =
    filteredRoles.find((r) => r.id === selectedRoleId) ?? filteredRoles[0] ?? ROLES[0];

  const activeStyle = FACTION_STYLES[activeRole.faction];

  return (
    <section id="roles" className="border-b border-[#1A1917]/12 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
              03 / Character Dossier
            </span>
            <h2 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-[#1A1917] sm:text-4xl">
              The Role Codex
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#57534E]">
              Select any character card below to inspect their night abilities, edition availability,
              and tactical tips for surviving the table.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter roles">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === tab.id}
                onClick={() => {
                  setActiveFilter(tab.id);
                  const firstMatch = ROLES.find((role) => {
                    if (tab.id === 'all') return true;
                    if (tab.id === 'werewolf') return role.faction === 'werewolf';
                    return role.edition === tab.id;
                  });
                  if (firstMatch) setSelectedRoleId(firstMatch.id);
                }}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  activeFilter === tab.id
                    ? 'border-[#1A1917] bg-[#1A1917] text-[#FAF7F2]'
                    : 'border-[#1A1917]/15 bg-[#FAF7F2] text-[#57534E] hover:border-[#1A1917]/40 hover:text-[#1A1917]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Role selector cards */}
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {filteredRoles.map((role) => {
              const style = FACTION_STYLES[role.faction];
              const isSelected = role.id === activeRole.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setSelectedRoleId(role.id)}
                  className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                    isSelected
                      ? 'border-[#1A1917] bg-[#FAF7F2] shadow-[4px_4px_0px_0px_rgba(26,25,23,0.12)]'
                      : 'border-[#1A1917]/12 bg-white hover:border-[#1A1917]/35 hover:bg-[#FAF7F2]/60'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${style.iconBg}`}
                        >
                          <RoleIcon roleId={role.id} className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="font-editorial text-lg font-bold text-[#1A1917]">
                            {role.name}
                          </h3>
                          <span className="font-mono text-[11px] text-[#57534E]">
                            {role.chineseName}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${style.badge}`}
                      >
                        {style.label}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-snug text-[#57534E]">{role.tagline}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#1A1917]/8 pt-2.5 font-mono text-[10px] text-[#57534E]">
                    <span>{editionLabel(role.edition)}</span>
                    <span>{role.countIn12}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detailed inspector panel */}
          <div className="lg:col-span-5">
            <div
              className={`sticky top-24 rounded-2xl border bg-[#FAF7F2] p-6 shadow-[6px_6px_0px_0px_rgba(26,25,23,0.08)] sm:p-7 ${activeStyle.border}`}
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#1A1917]/10 pb-5">
                <div className="flex items-center gap-3.5">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${activeStyle.iconBg}`}
                  >
                    <RoleIcon roleId={activeRole.id} className="h-6 w-6" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-editorial text-2xl font-bold text-[#1A1917]">
                        {activeRole.name}
                      </h3>
                      <span className="font-mono text-sm text-[#57534E]">
                        ({activeRole.chineseName})
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-xs text-[#57534E]">
                      {editionLabel(activeRole.edition)} · {activeRole.countIn12}
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#1A1917]">{activeRole.summary}</p>

              <div className="mt-5 space-y-4">
                <div className="rounded-xl border border-[#1A1917]/10 bg-white p-4">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#57534E]">
                    Core Ability
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-[#1A1917]">
                    {activeRole.ability}
                  </p>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl border border-[#1A1917]/10 bg-white p-3.5">
                  <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-[#4338CA]" />
                  <div>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#57534E]">
                      Night Timing
                    </span>
                    <p className="text-xs font-medium text-[#1A1917]">{activeRole.wakesAtNight}</p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#15803D]/20 bg-[#15803D]/6 p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#15803D]">
                    <Lightbulb className="h-3.5 w-3.5" />
                    Pro Tip
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#1A1917]">
                    {activeRole.proTip}
                  </p>
                </div>

                <div className="rounded-xl border border-[#B91C1C]/20 bg-[#B91C1C]/6 p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#B91C1C]">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Common Pitfall
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#1A1917]">
                    {activeRole.pitfall}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
