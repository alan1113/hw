import { useState } from 'react';
import { RoleIcon } from './RoleIcon';
import { ArrowDownRight } from 'lucide-react';

interface DeckCard {
  id: 'villager' | 'witch' | 'seer' | 'werewolf';
  name: string;
  pip: string;
  countTag: string;
  archetype: string;
  factionLabel: string;
  summary: string;
  accentHex: string;
  tintBg: string;
  borderClass: string;
  badgeClass: string;
  restTransform: string;
  activeTransform: string;
}

const DECK_CARDS: DeckCard[] = [
  {
    id: 'villager',
    name: 'Villager',
    pip: 'V',
    countTag: '×4',
    archetype: 'Townsfolk',
    factionLabel: 'Good · Townsfolk',
    summary: 'No hidden powers—relies on sharp listening, logic, and the daytime exile vote.',
    accentHex: '#15803D',
    tintBg: 'bg-[#F4FAF6]',
    borderClass: 'border-[#15803D]/35',
    badgeClass: 'bg-[#15803D]/12 text-[#15803D]',
    restTransform:
      'left-1/2 -translate-x-[calc(50%+68px)] sm:-translate-x-[calc(50%+90px)] translate-y-6 -rotate-12',
    activeTransform:
      'left-1/2 -translate-x-[calc(50%+68px)] sm:-translate-x-[calc(50%+90px)] -translate-y-2 -rotate-2 scale-[1.06]',
  },
  {
    id: 'witch',
    name: 'Witch',
    pip: 'W',
    countTag: '×1',
    archetype: 'Alchemist',
    factionLabel: 'Good · Special Role',
    summary: 'Carries one Antidote to rescue a victim and one Poison to eliminate a suspect.',
    accentHex: '#4338CA',
    tintBg: 'bg-[#F6F6FE]',
    borderClass: 'border-[#4338CA]/35',
    badgeClass: 'bg-[#4338CA]/12 text-[#4338CA]',
    restTransform:
      'left-1/2 -translate-x-[calc(50%+23px)] sm:-translate-x-[calc(50%+30px)] translate-y-2 -rotate-4',
    activeTransform:
      'left-1/2 -translate-x-[calc(50%+23px)] sm:-translate-x-[calc(50%+30px)] -translate-y-4 rotate-0 scale-[1.06]',
  },
  {
    id: 'seer',
    name: 'Seer',
    pip: 'S',
    countTag: '×1',
    archetype: 'Oracle',
    factionLabel: 'Good · Special Role',
    summary: 'Inspects one living player every night to learn whether they are Good or Werewolf.',
    accentHex: '#4338CA',
    tintBg: 'bg-[#F6F6FE]',
    borderClass: 'border-[#4338CA]/40',
    badgeClass: 'bg-[#4338CA]/12 text-[#4338CA]',
    restTransform:
      'left-1/2 -translate-x-[calc(50%-23px)] sm:-translate-x-[calc(50%-30px)] translate-y-2 rotate-4',
    activeTransform:
      'left-1/2 -translate-x-[calc(50%-23px)] sm:-translate-x-[calc(50%-30px)] -translate-y-4 rotate-0 scale-[1.06]',
  },
  {
    id: 'werewolf',
    name: 'Werewolf',
    pip: 'W',
    countTag: '×4',
    archetype: 'Predator',
    factionLabel: 'Werewolf Pack',
    summary:
      'Hunts one victim each night with three packmates (one may be the Wolf King) and deceives the table by day.',
    accentHex: '#B91C1C',
    tintBg: 'bg-[#FDF4F4]',
    borderClass: 'border-[#B91C1C]/40',
    badgeClass: 'bg-[#B91C1C]/12 text-[#B91C1C]',
    restTransform:
      'left-1/2 -translate-x-[calc(50%-68px)] sm:-translate-x-[calc(50%-90px)] translate-y-6 rotate-12',
    activeTransform:
      'left-1/2 -translate-x-[calc(50%-68px)] sm:-translate-x-[calc(50%-90px)] -translate-y-2 rotate-2 scale-[1.06]',
  },
];

export function HeroCardFan() {
  const [selectedId, setSelectedId] = useState<DeckCard['id']>('seer');
  const activeCard = DECK_CARDS.find((card) => card.id === selectedId) ?? DECK_CARDS[2];

  return (
    <div>
      {/* Fanned physical role cards stage */}
      <div
        className="relative mx-auto h-[232px] w-full select-none sm:h-[258px]"
        role="group"
        aria-label="Signature 12-player role cards showcase"
      >
        {DECK_CARDS.map((card, index) => {
          const isSelected = card.id === selectedId;
          const zIndexClass = isSelected
            ? 'z-30'
            : index === 0
              ? 'z-0'
              : index === 1
                ? 'z-10'
                : index === 2
                  ? 'z-20'
                  : 'z-[25]';

          return (
            <button
              key={card.id}
              type="button"
              onClick={() => setSelectedId(card.id)}
              onMouseEnter={() => setSelectedId(card.id)}
              aria-pressed={isSelected}
              className={`absolute top-3 aspect-[5/7] w-[124px] cursor-pointer rounded-xl border-2 bg-white p-1.5 text-left transition-all duration-300 ease-out sm:w-[144px] ${
                card.borderClass
              } ${zIndexClass} ${isSelected ? card.activeTransform : card.restTransform} ${
                isSelected
                  ? 'shadow-[0_18px_36px_-12px_rgba(26,25,23,0.32)] ring-2 ring-[#1A1917]/15'
                  : 'shadow-[0_10px_20px_-10px_rgba(26,25,23,0.22)] hover:-translate-y-1'
              }`}
            >
              {/* Inner hairline tabletop card frame */}
              <div
                className={`relative flex h-full w-full flex-col justify-between rounded-lg border border-[#1A1917]/12 p-2.5 ${card.tintBg}`}
              >
                {/* Top corner pip */}
                <div className="flex items-start justify-between">
                  <div className="leading-none">
                    <span
                      className="font-editorial block text-sm font-bold"
                      style={{ color: card.accentHex }}
                    >
                      {card.pip}
                    </span>
                    <span className="font-mono text-[9px] font-semibold text-[#57534E]">
                      {card.countTag}
                    </span>
                  </div>
                  <span className="font-mono rounded bg-white/85 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wider text-[#57534E] ring-1 ring-[#1A1917]/10">
                    {card.archetype}
                  </span>
                </div>

                {/* Center medallion crest */}
                <div className="my-auto flex flex-col items-center">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full border-2 bg-white shadow-xs sm:h-14 sm:w-14"
                    style={{ borderColor: card.accentHex, color: card.accentHex }}
                  >
                    <RoleIcon roleId={card.id} className="h-6 w-6 sm:h-7 sm:w-7" />
                  </div>
                </div>

                {/* Bottom card title & inverted pip */}
                <div className="flex items-end justify-between border-t border-[#1A1917]/10 pt-1.5">
                  <div>
                    <span className="font-editorial block text-sm font-bold leading-tight text-[#1A1917] sm:text-base">
                      {card.name}
                    </span>
                  </div>
                  <span
                    className="font-editorial rotate-180 text-xs font-bold leading-none opacity-65"
                    style={{ color: card.accentHex }}
                  >
                    {card.pip}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive selected-card caption */}
      <div className="mt-2 rounded-xl border border-[#1A1917]/10 bg-[#FAF7F2] p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-editorial text-base font-bold text-[#1A1917]">
              {activeCard.name}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${activeCard.badgeClass}`}
            >
              {activeCard.factionLabel}
            </span>
          </div>
          <a
            href="#roles"
            className="inline-flex items-center gap-1 border-b border-[#1A1917]/30 pb-0.5 font-mono text-[11px] font-semibold leading-none text-[#1A1917] transition-colors hover:border-[#B91C1C] hover:text-[#B91C1C]"
          >
            <span>All 8 Roles</span>
            <ArrowDownRight className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">{activeCard.summary}</p>
      </div>
    </div>
  );
}
