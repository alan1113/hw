export type Faction = 'village' | 'special' | 'werewolf' | 'neutral';
export type EditionTag = 'both' | 'standard-12' | 'western';

export interface AuthorInfo {
  authorName: string;
  studentId: string;
  course: string;
  instructor: string;
  semester: string;
}

/**
 * Reserved assignment metadata for the footer colophon.
 * Fill in any non-empty string below when ready to display your details.
 */
export const AUTHOR_INFO: AuthorInfo = {
  authorName: '',
  studentId: '',
  course: '',
  instructor: '',
  semester: '',
};

export interface TimelineEvent {
  year: string;
  title: string;
  subtitle: string;
  location: string;
  description: string;
}

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: '1986',
    title: 'Mafia Is Born',
    subtitle: 'Dimitry Davidoff',
    location: 'Moscow State University',
    description:
      'Psychology student Dimitry Davidoff created Mafia as a live classroom experiment modeling a classic asymmetry: an informed minority trying to survive among an uninformed majority.',
  },
  {
    year: '1997',
    title: 'The Werewolf Retheme',
    subtitle: 'Andrew Plotkin',
    location: 'United States',
    description:
      'Game designer Andrew Plotkin replaced the Mafia theme with a folkloric village haunted by hidden werewolves, giving the social deduction genre its iconic night-and-day fantasy framing.',
  },
  {
    year: '2001',
    title: 'The Werewolves of Millers Hollow',
    subtitle: 'P. des Pallières & H. Marly',
    location: 'France',
    description:
      'Published by Lui-même, this boxed card game popularized classic village roles—including the Seer, Witch, Hunter, Cupid, and Little Girl—and became the definitive Western tabletop standard.',
  },
  {
    year: '2010s+',
    title: '12-Player Standard Werewolf',
    subtitle: 'Competitive Tabletop & Broadcast Era',
    location: 'Taiwan & East Asia',
    description:
      'In Taiwan and across East Asia, Werewolf (狼人殺) evolved into a tightly balanced 12-player format featuring fixed 4-4-4 factions, strict turn order, Sheriff elections, and logical deduction vocabulary.',
  },
];

export interface ComparisonDimension {
  dimension: string;
  westernClassic: string;
  standard12: string;
  takeaway: string;
}

export const VARIANT_COMPARISONS: ComparisonDimension[] = [
  {
    dimension: 'Player Count & Setup',
    westernClassic:
      'Flexible group size from 8 to 18+ players. The Moderator freely mixes roles to fit party energy and table size.',
    standard12:
      'Strictly balanced 12-player formula: 4 Werewolves, 4 Villagers, and 4 Special Roles (typically Seer, Witch, Hunter, and Guard or Idiot).',
    takeaway: 'Western rewards party flexibility; 12-Player guarantees tournament-style balance.',
  },
  {
    dimension: 'Victory Conditions',
    westernClassic:
      'Total Elimination ("Kill All"): Werewolves usually must eliminate every surviving Townsfolk member (or Lovers win as a solo duo).',
    standard12:
      'Side Elimination ("Slaughter Side"): Werewolves win immediately once either all 4 Villagers OR all 4 Special Roles are eliminated.',
    takeaway: 'Side Elimination creates tense late-game bluffing over who is a Villager versus a God role.',
  },
  {
    dimension: 'Night Action Order',
    westernClassic:
      'Modular wake-up order depending on which cards are in play (often Cupid on Night 1, then Werewolves, Seer, and Witch).',
    standard12:
      'Fixed tactical sequence every night: Guard → Werewolves → Witch → Seer. Interactions like Guard + Antidote conflicts are strictly codified.',
    takeaway: 'Memorizing the exact sequence is essential for tracking saves and double-kills.',
  },
  {
    dimension: 'Daytime Debate Style',
    westernClassic:
      'Freeform open discussion, cross-talk, dramatic accusations, and lively social persuasion without strict speaking timers.',
    standard12:
      'Sequential clockwise or counter-clockwise speeches with time limits, opened by a Day 1 Sheriff Election (警長競選) that sets speaking order.',
    takeaway: 'Western feels like improvisational theater; 12-Player plays like a structured courtroom debate.',
  },
  {
    dimension: 'Signature Roles',
    westernClassic:
      'Features flavor-rich social roles such as Cupid (links two Lovers), the Little Girl (peeks at night), and the Thief.',
    standard12:
      'Centers on high-information logic roles: Seer, Witch, Hunter, Guard, and Idiot, plus tactical Werewolf plays like Self-Destruct (自爆).',
    takeaway: 'Every role in the 12-player set feeds concrete deduction clues to the table.',
  },
  {
    dimension: 'Elimination & Last Words',
    westernClassic:
      'Eliminated players usually reveal their role card immediately (unless custom house rules hide it) and exit quietly.',
    standard12:
      'Role identities stay hidden upon death. Night-1 victims and daytime exiles give final "Last Words" speeches to pass clues.',
    takeaway: 'Hidden dead roles force players to deduce who truly died—and who is lying.',
  },
];

export interface RoleProfile {
  id: string;
  name: string;
  chineseName: string;
  faction: Faction;
  edition: EditionTag;
  countIn12: string;
  tagline: string;
  summary: string;
  ability: string;
  wakesAtNight: string;
  proTip: string;
  pitfall: string;
}

export const ROLES: RoleProfile[] = [
  {
    id: 'seer',
    name: 'Seer',
    chineseName: '預言家',
    faction: 'special',
    edition: 'both',
    countIn12: '1 in 12-Player',
    tagline: 'The village’s primary compass of truth.',
    summary:
      'Each night, the Seer silently points to one living player, and the Moderator signals whether that player belongs to the Good side or the Werewolf pack.',
    ability:
      'Inspect one player’s alignment every night (Good vs. Werewolf). Does not see exact Special Role titles.',
    wakesAtNight: 'Every night (last Special Role in 12-player mode)',
    proTip:
      'In 12-player games, run for Sheriff on Day 1 and publicly announce your "Badge Flow"—the next two players you plan to inspect—so the village keeps your roadmap even if you fall.',
    pitfall:
      'Revealing too quietly or failing to explain why you chose your Night 1 target makes it easy for a fake-claiming Werewolf to steal credibility.',
  },
  {
    id: 'witch',
    name: 'Witch',
    chineseName: '女巫',
    faction: 'special',
    edition: 'both',
    countIn12: '1 in 12-Player',
    tagline: 'Two single-use potions that decide life and death.',
    summary:
      'The Witch carries one Antidote to rescue a werewolf victim and one Poison to eliminate any suspect. Once either potion is spent, it is gone for the rest of the match.',
    ability:
      'Use Antidote (save tonight’s werewolf target) or Poison (eliminate one player). Cannot use both on the same night.',
    wakesAtNight: 'Every night after Werewolves',
    proTip:
      'In standard 12-player play, saving the Night 1 victim is common practice because it creates a trusted "Silver Water" ally—unless you suspect a Werewolf self-attack.',
    pitfall:
      'Self-rescue is banned after Night 1 in most 12-player rulebooks, and double-saving a player already protected by the Guard can accidentally kill them ("Double-Save Kill").',
  },
  {
    id: 'hunter',
    name: 'Hunter',
    chineseName: '獵人',
    faction: 'special',
    edition: 'both',
    countIn12: '1 in 12-Player',
    tagline: 'Never goes down without firing a final shot.',
    summary:
      'A fearless deterrent on the Good team. When eliminated by a werewolf attack at night or a village vote by day, the Hunter may immediately shoot and eliminate one living player.',
    ability:
      'Upon elimination (by claws or vote), reveal your gun and eliminate one other player—except if killed by the Witch’s Poison.',
    wakesAtNight: 'Night 1 check only (Moderator confirms gun status)',
    proTip:
      'Keep your identity subtle early on to bait Werewolves, or claim boldly late in the game to force the table to respect your final shot.',
    pitfall:
      'Shooting blindly on impulse when eliminated. If you have no clear Werewolf read, passing your shot is better than accidentally eliminating a Special Role.',
  },
  {
    id: 'guard',
    name: 'Guard',
    chineseName: '守衛',
    faction: 'special',
    edition: 'standard-12',
    countIn12: '1 in 12-Player (alt. Idiot)',
    tagline: 'Silent shield watching over key allies in the dark.',
    summary:
      'A staple of the 12-player "Seer–Witch–Hunter–Guard" setup. Each night, the Guard protects one player (including themselves) from a werewolf strike.',
    ability:
      'Shield one player per night against Werewolf elimination. Cannot guard the exact same player on two consecutive nights.',
    wakesAtNight: 'First to wake every night',
    proTip:
      'Skip guarding on Night 1 ("empty guard") if the Witch is likely to use her Antidote—this avoids the fatal Guard + Antidote overlap.',
    pitfall:
      'Accidentally protecting the same person the Witch rescues causes both effects to clash in 12-player rules, leaving the target eliminated.',
  },
  {
    id: 'idiot',
    name: 'Idiot',
    chineseName: '白癡',
    faction: 'special',
    edition: 'standard-12',
    countIn12: '1 in 12-Player (alt. Guard)',
    tagline: 'Cannot be exiled by the crowd—at a quiet cost.',
    summary:
      'In the "Seer–Witch–Hunter–Idiot" variant, if the village mistakenly votes to exile the Idiot during the day, the Idiot flips their card to survive—but forfeits all future voting rights.',
    ability:
      'Immune to daytime vote elimination once revealed; remains in play to speak, though permanently stripped of voting privileges.',
    wakesAtNight: 'Does not wake at night',
    proTip:
      'Even without a vote, a confirmed Idiot is an unbreakable anchor of truth for the village and still counts as a living Special Role against Side Elimination.',
    pitfall:
      'Drawing needless suspicion on Day 1 and forcing an early reveal wastes your hidden protection against Werewolf night attacks.',
  },
  {
    id: 'villager',
    name: 'Villager',
    chineseName: '平民',
    faction: 'village',
    edition: 'both',
    countIn12: '4 in 12-Player',
    tagline: 'No magic, no shield—only ears, voice, and vote.',
    summary:
      'Villagers sleep through every night without special powers. Yet they form the backbone of the town: sharp listening, logical consistency, and disciplined voting win the game.',
    ability:
      'No night abilities. Participates in daytime speeches, reads contradictions, and casts crucial exile votes.',
    wakesAtNight: 'Sleeps through the night',
    proTip:
      'Focus on voting patterns rather than gut feelings—who protected whom, and whose tone shifted after an accusation?',
    pitfall:
      'Pretending to be a Special Role ("bluffing God") without a good reason often confuses the real Witch and Seer far more than it tricks the Werewolves.',
  },
  {
    id: 'werewolf',
    name: 'Werewolf',
    chineseName: '狼人',
    faction: 'werewolf',
    edition: 'both',
    countIn12: '4 in 12-Player',
    tagline: 'Predators by moonlight, model citizens by noon.',
    summary:
      'Werewolves know each other from Night 1. Together they choose one victim each night, then spend the day weaving plausible alibis, framing Villagers, and contesting the Seer.',
    ability:
      'Mutually select one player to eliminate each night. In 12-player rules, a Werewolf may also "Self-Destruct" by day to instantly cut off debate and skip to night.',
    wakesAtNight: 'Every night (with packmates)',
    proTip:
      'Assign one packmate to "jump" as a fake Seer on Day 1 while others distance themselves—or occasionally vote against a doomed packmate ("bussing") to earn lifelong trust.',
    pitfall:
      'All Werewolves defending the same suspect or speaking in identical logic makes the pack easy to spot once one wolf falls.',
  },
  {
    id: 'cupid',
    name: 'Cupid',
    chineseName: '丘比特',
    faction: 'neutral',
    edition: 'western',
    countIn12: 'Western Classic',
    tagline: 'An arrow that binds two fates—even across enemy lines.',
    summary:
      'A beloved Western Millers Hollow role. On Night 1, Cupid links any two players as Lovers. If one Lover dies, the other immediately dies of heartbreak.',
    ability:
      'Link two players on Night 1. If one is a Villager and the other is a Werewolf, the Lovers form a secret third faction aiming to be the last two alive.',
    wakesAtNight: 'Night 1 only',
    proTip:
      'When linking yourself or two strong speakers, watch closely for who subtly refuses to vote for their partner.',
    pitfall:
      'Underestimating a mixed Human–Werewolf couple: they can quietly sabotage both teams if left unchecked until the final four.',
  },
  {
    id: 'little-girl',
    name: 'Little Girl',
    chineseName: '小女孩',
    faction: 'village',
    edition: 'western',
    countIn12: 'Western Classic',
    tagline: 'High-stakes curiosity under the cover of darkness.',
    summary:
      'Iconic to The Werewolves of Millers Hollow, the Little Girl may slightly crack open her eyes while the Werewolves are choosing their victim—at great personal peril.',
    ability:
      'May secretly peek during the Werewolves’ night turn. If caught peeking by a Werewolf, she risks becoming that night’s immediate target.',
    wakesAtNight: 'Peeks covertly during Werewolves’ turn',
    proTip:
      'Do not blurt out every Werewolf you spotted immediately on Day 1 without protection—or you will reveal yourself to the remaining pack.',
    pitfall:
      'Moving your head too obviously or staring too long makes it trivial for Werewolves to notice you peeking.',
  },
  {
    id: 'sheriff',
    name: 'Sheriff / Mayor',
    chineseName: '警長 / 村長',
    faction: 'neutral',
    edition: 'both',
    countIn12: '1 Elected Badge (Overlay)',
    tagline: 'One extra half-vote—and the right to steer the table.',
    summary:
      'Not a hidden role card, but a public badge elected on Day 1. In Western games, the Mayor breaks ties with a double vote; in 12-player Werewolf, the Sheriff holds a 1.5× vote and chooses speaking direction.',
    ability:
      'Daytime votes count as 1.5× (or 2× in Western classic). When eliminated, the Sheriff passes the badge to a trusted successor—or destroys it.',
    wakesAtNight: 'Public daytime title (not a night role)',
    proTip:
      'Watch who stays out of the Sheriff race so they can vote—only non-candidates get to cast ballots for Sheriff in 12-player mode!',
    pitfall:
      'Passing the Sheriff badge carelessly upon death can hand a decisive 1.5× tiebreaker directly to a hidden Werewolf.',
  },
];

export interface GameStep {
  id: string;
  phase: 'night' | 'day';
  stepNumber: string;
  title: string;
  editionBadge: 'Both Traditions' | '12-Player Standard' | 'Western Classic';
  activeRoles: string[];
  moderatorLine: string;
  explanation: string;
  ruleNote: string;
}

export const GAME_PHASES: GameStep[] = [
  {
    id: 'night-cupid',
    phase: 'night',
    stepNumber: 'N-00',
    title: 'Cupid Links the Lovers (Night 1 Only)',
    editionBadge: 'Western Classic',
    activeRoles: ['Cupid', 'Lovers'],
    moderatorLine: '"Cupid, wake up and choose two players to fall in love… Lovers, wake up and recognize one another."',
    explanation:
      'In Millers Hollow, Cupid opens the very first night by tapping two players. The Moderator taps those two players so they know each other’s faces—though not necessarily each other’s roles.',
    ruleNote: 'Skipped in standard 12-player competitive setups.',
  },
  {
    id: 'night-guard',
    phase: 'night',
    stepNumber: 'N-01',
    title: 'Guard Raises the Shield',
    editionBadge: '12-Player Standard',
    activeRoles: ['Guard'],
    moderatorLine: '"Guard, wake up. Choose one player to protect tonight."',
    explanation:
      'The Guard points silently to any living player (including themselves) to block a Werewolf attack that night. They cannot pick the same target two nights in a row.',
    ruleNote: 'If the Guard shields the same player the Witch heals with her Antidote, both protections clash and the victim dies ("Double-Save Kill").',
  },
  {
    id: 'night-wolves',
    phase: 'night',
    stepNumber: 'N-02',
    title: 'Werewolves Hunt Together',
    editionBadge: 'Both Traditions',
    activeRoles: ['Werewolves', 'Little Girl (Western peek)'],
    moderatorLine: '"Werewolves, wake up, recognize your pack, and agree on a single victim."',
    explanation:
      'All Werewolves open their eyes, communicate silently with hand gestures, and lock in one target. In Western games, the Little Girl may cautiously peek during this window.',
    ruleNote: 'Werewolves may intentionally target one of their own ("Self-Knife") to bluff as an innocent Silver Water.',
  },
  {
    id: 'night-witch',
    phase: 'night',
    stepNumber: 'N-03',
    title: 'Witch Weighs Antidote & Poison',
    editionBadge: 'Both Traditions',
    activeRoles: ['Witch'],
    moderatorLine: '"Witch, wake up. Tonight, this player was attacked. Will you use your Antidote? Will you use your Poison?"',
    explanation:
      'The Moderator gestures toward tonight’s Werewolf target. The Witch decides whether to spend her single Antidote, stay idle, or—if not using the Antidote—spend her single Poison on any suspect.',
    ruleNote: 'In 12-player games, the Witch can only self-rescue on Night 1 and can never use both potions on the same night.',
  },
  {
    id: 'night-seer',
    phase: 'night',
    stepNumber: 'N-04',
    title: 'Seer Reads an Aura',
    editionBadge: 'Both Traditions',
    activeRoles: ['Seer'],
    moderatorLine: '"Seer, wake up. Point to one player to learn their true alignment."',
    explanation:
      'The Seer chooses one living player. The Moderator gives a thumbs-up (Good / Village) or thumbs-down (Werewolf). The Seer then closes their eyes before dawn.',
    ruleNote: 'The Seer learns Good vs. Werewolf alignment—not whether a Good player is a Villager, Witch, or Hunter.',
  },
  {
    id: 'day-sheriff',
    phase: 'day',
    stepNumber: 'D-01',
    title: 'Sheriff Election (Day 1)',
    editionBadge: '12-Player Standard',
    activeRoles: ['All Candidates', 'Non-Candidate Voters'],
    moderatorLine: '"Anyone wishing to run for Sheriff, raise your hand now. Candidates will speak in order before the village votes."',
    explanation:
      'Before announcing who died on Night 1, 12-player tables hold a Sheriff Election. Candidates deliver campaign speeches—this is where the real Seer and a bold Werewolf usually clash head-to-head.',
    ruleNote: 'Only players who did NOT raise their hand for Sheriff may vote in the election; the winner gets a 1.5× vote weight.',
  },
  {
    id: 'day-dawn',
    phase: 'day',
    stepNumber: 'D-02',
    title: 'Dawn Report & Last Words',
    editionBadge: 'Both Traditions',
    activeRoles: ['Moderator', 'Eliminated Player(s)'],
    moderatorLine: '"Everyone, open your eyes. Last night, Player #4 was eliminated—or last night was a peaceful night."',
    explanation:
      'The Moderator announces who fell during the night without revealing how they died or what card they held. In 12-player games, Night-1 victims deliver a final Last Words speech; victims on later nights exit silently.',
    ruleNote: 'If a Hunter was attacked by Werewolves (not Poison), they may reveal their badge and fire their final shot right away.',
  },
  {
    id: 'day-debate',
    phase: 'day',
    stepNumber: 'D-03',
    title: 'Daytime Debate & Logic Mapping',
    editionBadge: 'Both Traditions',
    activeRoles: ['All Living Players'],
    moderatorLine: '"Discussion begins from the player to the left of the fallen victim (or as directed by the Sheriff)."',
    explanation:
      'Western games open into lively freeform debate, whereas 12-player games proceed player-by-player around the circle. Speakers compare Seer claims, potion clues, and voting inconsistencies.',
    ruleNote: 'At any moment during daytime speeches in 12-player mode, a Werewolf can flip their card to "Self-Destruct," immediately ending the day.',
  },
  {
    id: 'day-vote',
    phase: 'day',
    stepNumber: 'D-04',
    title: 'Public Vote, Exile & Victory Check',
    editionBadge: 'Both Traditions',
    activeRoles: ['All Living Voters', 'Sheriff / Idiot / Hunter'],
    moderatorLine: '"Everyone, vote simultaneously on three: one, two, three!"',
    explanation:
      'The player with the most votes (counting the Sheriff’s 1.5× weight) is exiled and gives Last Words. The Moderator then checks win conditions before night falls again.',
    ruleNote: 'If a tied vote persists after a runoff speech, no one is exiled and night resumes immediately.',
  },
];

export interface GlossaryItem {
  term: string;
  originTerm: string;
  definition: string;
  example: string;
}

export const GLOSSARY_TERMS: GlossaryItem[] = [
  {
    term: 'Gold Water',
    originTerm: '金水 (Golden Verification)',
    definition:
      'A player whom a claiming Seer inspected at night and declared to be on the Good team.',
    example: '"I checked Seat #7 last night—they are my Gold Water."',
  },
  {
    term: 'Check-Kill',
    originTerm: '查殺 (Caught Red-Handed)',
    definition:
      'A player whom a claiming Seer inspected at night and exposed as a Werewolf.',
    example: '"Seat #3 is a Check-Kill! Vote them out today."',
  },
  {
    term: 'Silver Water',
    originTerm: '銀水 (Potion-Saved)',
    definition:
      'The Night 1 Werewolf target rescued by the Witch’s Antidote—usually trusted, though a Werewolf self-attack is still possible.',
    example: '"Seat #9 is my Silver Water from Night 1."',
  },
  {
    term: 'Badge Flow',
    originTerm: '警徽流 (Sheriff Signal Plan)',
    definition:
      'A Seer’s pre-announced plan to pass or destroy the Sheriff Badge to encode their next night’s inspection result even if they die.',
    example: '"If I die tonight, passing the badge to #5 means #5 is Good; tearing it up means #5 is a Werewolf."',
  },
  {
    term: 'Self-Destruct',
    originTerm: '自爆 (Instant Night Skip)',
    definition:
      'A 12-player tactical move where a Werewolf openly reveals their card during the day to abruptly end speeches and force nightfall.',
    example: '"Before the real Seer finishes speaking, Seat #11 self-destructs to erase the day’s vote."',
  },
  {
    term: 'Bussing',
    originTerm: '倒鉤 (Sacrificing a Packmate)',
    definition:
      'When a Werewolf intentionally votes against and criticizes a fellow Werewolf to build long-term credibility with the village.',
    example: '"Seat #2 led the vote against a wolf on Day 1—everyone trusted them until the final round!"',
  },
];

export interface StrategyCard {
  factionName: string;
  badgeColor: 'sage' | 'indigo' | 'crimson';
  headline: string;
  bullets: string[];
}

export const STRATEGY_GUIDES: StrategyCard[] = [
  {
    factionName: 'For Villagers',
    badgeColor: 'sage',
    headline: 'Your vote is your superpower—track alignment, not vibes.',
    bullets: [
      'Never bluff as a Special Role without necessity; false claims break the real Seer’s and Witch’s deduction chains.',
      'Pay closer attention to who voted for whom than to who gave the prettiest speech.',
      'Explain your reasoning clearly on your turn so teammates know you are solving the puzzle alongside them.',
    ],
  },
  {
    factionName: 'For Special Roles',
    badgeColor: 'indigo',
    headline: 'Time your reveal—information too early invites claws, too late costs votes.',
    bullets: [
      'Seers must claim early enough to steer votes (usually Day 1 Sheriff race) and state clear inspection reasons.',
      'Witches and Guards should avoid overlapping saves on Night 1 and hide their identities until clues matter.',
      'Hunters should hold their trigger discipline—an unconfirmed shot can hand Werewolves a Side-Elimination win.',
    ],
  },
  {
    factionName: 'For Werewolves',
    badgeColor: 'crimson',
    headline: 'Win by splitting trust, not by hiding in total silence.',
    bullets: [
      'Have one Werewolf contest the Seer claim ("fake jump") while others blend in as thoughtful, logical Villagers.',
      'Vary your voting patterns across the pack so one captured wolf does not expose all three teammates.',
      'Track whether Special Roles or Villagers are closer to 0 left—Side Elimination lets you pivot targets mid-game.',
    ],
  },
];

export interface QuizQuestion {
  id: number;
  scenario: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    scenario:
      'In a standard 12-player game (4 Werewolves, 4 Villagers, 4 Special Roles), 3 Villagers have died and only 1 Villager remains—while all 4 Special Roles are still alive. What happens if the last Villager is eliminated?',
    options: [
      'The game continues because all 4 Special Roles are still alive.',
      'The Werewolves win immediately via Side Elimination (Slaughter Side).',
      'The Sheriff automatically turns into a Villager to balance the count.',
    ],
    correctIndex: 1,
    explanation:
      'In 12-player Standard Werewolf, the Side Elimination rule means Werewolves win the moment either ALL Villagers OR ALL Special Roles are eliminated—even if the other good group is completely intact!',
  },
  {
    id: 2,
    scenario:
      'On Night 2 in a 12-player game, the Guard shields Seat #6 and the Witch also uses her Antidote on Seat #6 after the Werewolves attack Seat #6. What happens at dawn?',
    options: [
      'Seat #6 survives safely with double protection.',
      'Seat #6 is eliminated because Guard protection and Witch Antidote clash.',
      'The Witch keeps her Antidote and Seat #6 becomes Sheriff.',
    ],
    correctIndex: 1,
    explanation:
      'Under standard 12-player rules, simultaneous protection from both the Guard and the Witch’s Antidote creates a "Double-Save Kill" (奶穿), causing the target to die anyway.',
  },
  {
    id: 3,
    scenario:
      'A Hunter is eliminated at night by the Witch’s Poison. Can the Hunter immediately shoot another player before leaving the table?',
    options: [
      'Yes—the Hunter always shoots whenever eliminated.',
      'No—the Witch’s Poison disables the Hunter’s final shot.',
      'Only if the Sheriff grants permission.',
    ],
    correctIndex: 1,
    explanation:
      'In both Western Millers Hollow and 12-player Werewolf, the Hunter can shoot when clawed by Werewolves or exiled by daytime vote—but NOT when poisoned by the Witch.',
  },
  {
    id: 4,
    scenario:
      'How does the Western classic (The Werewolves of Millers Hollow) differ most sharply from the 12-player Standard game?',
    options: [
      'Western games have no Seer or Witch.',
      'Western games use flexible player counts, freeform discussion, and Total Elimination instead of fixed 4-4-4 Side Elimination.',
      'In Western games, Werewolves never wake up at night.',
    ],
    correctIndex: 1,
    explanation:
      'Millers Hollow thrives on flexible group sizes (8–18+), lively cross-talk, unique roles like Cupid and the Little Girl, and Total Elimination rules.',
  },
];
