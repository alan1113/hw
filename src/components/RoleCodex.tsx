import { useMemo, useState } from 'react';
import { ROLES, type Faction, type RoleProfile } from '../data/werewolfData';
import { RoleIcon } from './RoleIcon';
import { Lightbulb, AlertTriangle, Clock3, Crown } from 'lucide-react';

type FilterOption = 'all' | 'special' | 'village' | 'werewolf' | 'neutral';

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All Roles (8)' },
  { id: 'special', label: 'Special Roles (5)' },
  { id: 'village', label: 'Villagers' },
  { id: 'werewolf', label: 'Werewolves' },
  { id: 'neutral', label: 'Public Title' },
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
    label: 'Public Badge',
  },
};

export function RoleCodex() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [selectedRoleId, setSelectedRoleId] = useState<string>('seer');

  const filteredRoles = useMemo(() => {
    return ROLES.filter((role) => {
      if (activeFilter === 'all') return true;
      return role.faction === activeFilter;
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
              03 / Roles &amp; Abilities
            </span>
            <h2 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-[#1A1917] sm:text-4xl">
              The 12-Player Role Directory
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#57534E]">
              Explore the standard 12-player roster—typically played with Seer, Witch, Hunter, and
              either Guard or Idiot, plus optional Wolf King boards—and the elected Sheriff badge.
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
                  const firstMatch = ROLES.find((role) =>
                    tab.id === 'all' ? true : role.faction === tab.id,
                  );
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
                      <div className="flex items-start gap-3">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${style.iconBg}`}
                        >
                          <RoleIcon roleId={role.id} className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-editorial text-lg font-bold leading-tight text-[#1A1917]">
                            {role.name}
                          </h3>
                          <span className="font-mono mt-0.5 block text-[11px] leading-snug text-[#57534E]">
                            {role.slotType}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold leading-normal ${style.badge}`}
                      >
                        {style.label}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-snug text-[#57534E]">{role.tagline}</p>
                    {role.variantNote && (
                      <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#B91C1C]/25 bg-[#B91C1C]/6 px-2.5 py-1 font-mono text-[10px] font-semibold leading-none text-[#B91C1C]">
                        <Crown className="h-3 w-3 shrink-0" />
                        <span>Includes {role.variantNote.title}</span>
                      </div>
                    )}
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
                    <h3 className="font-editorial text-2xl font-bold text-[#1A1917]">
                      {activeRole.name}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-[#57534E]">
                      {activeRole.slotType}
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

                {activeRole.variantNote && (
                  <div className="rounded-xl border border-[#B91C1C]/25 bg-white p-4">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#B91C1C]">
                      <Crown className="h-3.5 w-3.5 shrink-0" />
                      <span className="leading-none">{activeRole.variantNote.title}</span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#1A1917]">
                      {activeRole.variantNote.summary}
                    </p>
                  </div>
                )}

                <div className="rounded-xl border border-[#1A1917]/10 bg-white p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#57534E]">
                    <Clock3 className="h-3.5 w-3.5 shrink-0 text-[#4338CA]" />
                    <span className="leading-none">Night Timing</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-[#1A1917]">
                    {activeRole.wakesAtNight}
                  </p>
                </div>

                <div className="rounded-xl border border-[#15803D]/20 bg-[#15803D]/6 p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#15803D]">
                    <Lightbulb className="h-3.5 w-3.5 shrink-0" />
                    <span className="leading-none">Pro Tip</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#1A1917]">
                    {activeRole.proTip}
                  </p>
                </div>

                <div className="rounded-xl border border-[#B91C1C]/20 bg-[#B91C1C]/6 p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#B91C1C]">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    <span className="leading-none">Common Pitfall</span>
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
