export type Faction = 'village' | 'special' | 'werewolf' | 'neutral';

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
      'Game designer Andrew Plotkin replaced the Mafia premise with a folkloric village haunted by hidden werewolves, giving the social deduction genre its iconic night-and-day setting.',
  },
  {
    year: '2001',
    title: 'The Werewolves of Millers Hollow',
    subtitle: 'P. des Pallières & H. Marly',
    location: 'France',
    description:
      'The original European tabletop card edition introduced classic roles such as the Seer, Witch, and Hunter with flexible party sizes, freeform chatter, and total-elimination win rules.',
  },
  {
    year: '2010s+',
    title: 'Modern 12-Player Standard',
    subtitle: 'Competitive Table & Broadcast Format',
    location: 'Chinese-Speaking World',
    description:
      'Building on those European roots, tabletop clubs and variety shows across the Chinese-speaking world refined Werewolf into a tightly balanced 12-player format featuring fixed 4-4-4 factions, Sheriff elections, and structured deductive logic.',
  },
];

export interface SetupPillar {
  title: string;
  tag: string;
  description: string;
}

export const SETUP_PILLARS: SetupPillar[] = [
  {
    title: 'Fixed 4-4-4 Faction Balance',
    tag: '12 Players',
    description:
      'Every standard match seats exactly 12 players: 4 Werewolves (sometimes including a Wolf King), 4 Special Roles (Seer, Witch, Hunter, plus either Guard or Idiot), and 4 ordinary Villagers—guaranteeing consistent mathematical balance from the start.',
  },
  {
    title: 'Side Elimination Victory',
    tag: 'Win Condition',
    description:
      'The Good side wins by eliminating all 4 Werewolves. The Werewolves win the instant they wipe out either all 4 Special Roles OR all 4 Villagers—turning role concealment into an intense mid-game bluffing battle.',
  },
  {
    title: 'Day 1 Sheriff Election',
    tag: '1.5× Vote & Turn Order',
    description:
      'Before Day 1 debate begins, players may run for Sheriff. Candidates deliver campaign speeches while non-candidates vote; the winner gains a 1.5× ballot weight, sets the speaking order, and anchors the clash between real and fake Seers.',
  },
  {
    title: 'Hidden Roles Upon Elimination',
    tag: 'No Card Flips',
    description:
      'When players fall at night or by daytime vote, their role cards stay face down. Night-1 victims and exiled players give brief Last Words to share final deductions before leaving the table.',
  },
];

export interface RoleProfile {
  id: string;
  name: string;
  faction: Faction;
  slotType: string;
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
    faction: 'special',
    slotType: 'Core Special Role (1 per game)',
    tagline: 'The village’s primary compass of truth.',
    summary:
      'Each night, the Seer silently points to one living player, and the Moderator signals whether that player belongs to the Good side or the Werewolf pack.',
    ability:
      'Inspect one player’s alignment every night (Good vs. Werewolf). Does not reveal whether a Good player is a Villager or another Special Role.',
    wakesAtNight: 'Every night (4th to wake)',
    proTip:
      'Run for Sheriff on Day 1 and publicly announce your "Badge Flow"—the next two players you plan to inspect—so the village inherits your roadmap even if you are eliminated.',
    pitfall:
      'Holding back your identity too long or failing to explain why you picked your Night 1 target makes it easy for a fake-claiming Werewolf to steal the table’s trust.',
  },
  {
    id: 'witch',
    name: 'Witch',
    faction: 'special',
    slotType: 'Core Special Role (1 per game)',
    tagline: 'Two single-use potions that decide life and death.',
    summary:
      'The Witch carries one Antidote to rescue a Werewolf victim and one Poison to eliminate any suspect. Once either potion is spent, it cannot be used again.',
    ability:
      'Use Antidote (save tonight’s Werewolf target) or Poison (eliminate one player). Cannot use both potions on the same night, and can only self-rescue on Night 1.',
    wakesAtNight: 'Every night (3rd to wake, after Werewolves)',
    proTip:
      'Saving the Night 1 victim is standard practice because it keeps a Good player alive and gives you a trusted ally—unless you strongly suspect a Werewolf self-attack.',
    pitfall:
      'Healing a player whom the Guard already shielded triggers a "Double-Save Kill" under standard 12-player rules, causing the target to fall anyway.',
  },
  {
    id: 'hunter',
    name: 'Hunter',
    faction: 'special',
    slotType: 'Core Special Role (1 per game)',
    tagline: 'Never goes down without firing a final shot.',
    summary:
      'A fearless deterrent on the Good team. When eliminated by a Werewolf attack at night or a village vote by day, the Hunter may immediately shoot and eliminate one living player.',
    ability:
      'Upon elimination (by claws or vote), reveal your identity and eliminate one other player—except if killed by the Witch’s Poison.',
    wakesAtNight: 'Night 1 check only (Moderator confirms gun status)',
    proTip:
      'Keep a low profile early to bait Werewolves into wasting a night attack on you, or step forward late in the game to anchor the village vote.',
    pitfall:
      'Firing blindly out of frustration when voted out. If you have no clear Werewolf read, holding your shot prevents accidentally finishing off your own side.',
  },
  {
    id: 'guard',
    name: 'Guard',
    faction: 'special',
    slotType: '4th Special Role (Variant A)',
    tagline: 'Silent shield watching over key allies in the dark.',
    summary:
      'Featured in the classic Seer–Witch–Hunter–Guard setup. Each night, the Guard protects one living player (including themselves) against a Werewolf strike.',
    ability:
      'Shield one player per night against Werewolf elimination. Cannot guard the exact same player on two consecutive nights.',
    wakesAtNight: 'Every night (1st to wake)',
    proTip:
      'Leave your shield empty on Night 1 if the Witch is likely to use her Antidote—this avoids the fatal Guard + Antidote clash while preserving your protection options.',
    pitfall:
      'Protecting the exact player the Witch heals causes both protections to cancel out, leaving the victim eliminated at dawn.',
  },
  {
    id: 'idiot',
    name: 'Idiot',
    faction: 'special',
    slotType: '4th Special Role (Variant B)',
    tagline: 'Cannot be exiled by the crowd—at a quiet cost.',
    summary:
      'Featured in the Seer–Witch–Hunter–Idiot variant. If the village mistakenly votes to exile the Idiot during the day, the Idiot reveals their card to survive—but loses all future voting rights.',
    ability:
      'Immune to daytime vote elimination once revealed; stays at the table to speak and debate, though permanently stripped of voting privileges.',
    wakesAtNight: 'Does not wake at night',
    proTip:
      'Even without a ballot, a confirmed Idiot serves as an undeniable anchor of truth for the village and still keeps the Special Role count alive against Side Elimination.',
    pitfall:
      'Drawing needless suspicion on Day 1 and forcing an early reveal lets Werewolves locate and eliminate you safely at night.',
  },
  {
    id: 'villager',
    name: 'Villager',
    faction: 'village',
    slotType: 'Townsfolk (4 per game)',
    tagline: 'No magic, no shield—only ears, voice, and vote.',
    summary:
      'Villagers sleep through every night without special powers. Yet they form the backbone of the town: sharp listening, logical consistency, and disciplined voting win the game.',
    ability:
      'No night abilities. Participates in daytime speeches, tracks contradictions, and casts crucial exile votes.',
    wakesAtNight: 'Sleeps through the night',
    proTip:
      'Judge players by their voting history and position changes rather than dramatic acting—who defended whom after a Seer claim?',
    pitfall:
      'Pretending to be a Special Role without a tactical reason confuses the real Witch and Seer far more than it tricks the Werewolves.',
  },
  {
    id: 'werewolf',
    name: 'Werewolf',
    faction: 'werewolf',
    slotType: 'Werewolf Pack (3–4 per game)',
    tagline: 'Predators by moonlight, model citizens by noon.',
    summary:
      'All four Werewolves recognize each other on Night 1. Together they eliminate one target each night, then spend the day weaving alibis, impersonating the Seer, and framing Villagers.',
    ability:
      'Mutually eliminate one player each night. During daytime speeches, any Werewolf may also "Self-Destruct" by flipping their card to immediately end the day and force nightfall.',
    wakesAtNight: 'Every night (2nd to wake, with packmates)',
    proTip:
      'Have one packmate contest the Seer claim while the rest blend in as thoughtful Villagers—or occasionally vote out a doomed teammate to earn unbreakable trust.',
    pitfall:
      'All four Werewolves defending the same suspect or echoing identical arguments makes the pack easy to trace once a single wolf is caught.',
  },
  {
    id: 'wolf-king',
    name: 'Wolf King',
    faction: 'werewolf',
    slotType: 'Wolf Pack Variant (1 of 4 Wolves)',
    tagline: 'A deadly pack leader who drags down an enemy upon exile.',
    summary:
      'In Wolf King boards, one of the four Werewolves is upgraded to the Wolf King. While hunting alongside the pack at night, the Wolf King gains a feared counter-strike if exiled by the village.',
    ability:
      'Hunts with the pack each night. When eliminated by a daytime exile vote (or Hunter’s shot), the Wolf King may immediately eliminate one living player—except if poisoned by the Witch or using Self-Destruct.',
    wakesAtNight: 'Every night (2nd to wake, with packmates)',
    proTip:
      'Play boldly or bluff as a Special Role: if the village votes you out, your retaliatory strike can finish off a confirmed Seer or Witch to accelerate Side Elimination.',
    pitfall:
      'Self-Destructing forfeits your counter-strike completely, and drawing suspicion from the Witch early risks getting silently poisoned at night without firing back.',
  },
  {
    id: 'sheriff',
    name: 'Sheriff',
    faction: 'neutral',
    slotType: 'Public Elected Badge (Overlay)',
    tagline: 'A 1.5× vote—and the power to steer the table.',
    summary:
      'Not a hidden role card, but a public badge elected on Day 1 before dawn results are announced. The Sheriff sets the speaking direction, summarizes arguments, and casts a 1.5× vote.',
    ability:
      'Daytime ballots count as 1.5×. Upon elimination, the Sheriff passes the badge to any living player to extend trust—or tears it up to remove the badge from play.',
    wakesAtNight: 'Public daytime title (not a night role)',
    proTip:
      'Pay close attention to who stays out of the Sheriff race so they can cast ballots—only non-candidates get to vote in the Day 1 election.',
    pitfall:
      'Passing the Sheriff badge carelessly upon death can hand a decisive 1.5× tiebreaker directly to a hidden Werewolf.',
  },
];

export interface GameStep {
  id: string;
  phase: 'night' | 'day';
  stepNumber: string;
  title: string;
  activeRoles: string[];
  moderatorLine: string;
  explanation: string;
  ruleNote: string;
}

export const GAME_PHASES: GameStep[] = [
  {
    id: 'night-guard',
    phase: 'night',
    stepNumber: 'N-01',
    title: 'Guard Raises the Shield',
    activeRoles: ['Guard'],
    moderatorLine: '"Guard, wake up. Choose one player to protect tonight."',
    explanation:
      'If the Guard variant is in play, the Guard opens the night by pointing silently to any living player (including themselves) to block a Werewolf attack. They cannot pick the same target two nights in a row.',
    ruleNote:
      'If the Guard shields the same player the Witch saves with her Antidote, both protections clash and the target dies ("Double-Save Kill").',
  },
  {
    id: 'night-wolves',
    phase: 'night',
    stepNumber: 'N-02',
    title: 'Werewolves Hunt Together',
    activeRoles: ['All 4 Werewolves'],
    moderatorLine: '"Werewolves, wake up, recognize your pack, and agree on a single victim."',
    explanation:
      'All living Werewolves open their eyes, coordinate silently with hand gestures, and lock in one target. Consistency in their daytime cover story often starts with who they target here.',
    ruleNote:
      'Werewolves may intentionally target one of their own ("Self-Attack") to bluff as an innocent player saved by the Witch.',
  },
  {
    id: 'night-witch',
    phase: 'night',
    stepNumber: 'N-03',
    title: 'Witch Weighs Antidote & Poison',
    activeRoles: ['Witch'],
    moderatorLine:
      '"Witch, wake up. Tonight, this player was attacked. Will you use your Antidote? Will you use your Poison?"',
    explanation:
      'The Moderator points to tonight’s Werewolf target. The Witch decides whether to spend her single Antidote, hold both potions, or—if not healing—spend her single Poison on any suspect.',
    ruleNote:
      'The Witch can only rescue herself on Night 1 and can never use both Antidote and Poison on the same night.',
  },
  {
    id: 'night-seer',
    phase: 'night',
    stepNumber: 'N-04',
    title: 'Seer Reads an Aura',
    activeRoles: ['Seer'],
    moderatorLine: '"Seer, wake up. Point to one player to learn their true alignment."',
    explanation:
      'The Seer chooses one living player. The Moderator signals Good (thumbs-up) or Werewolf (thumbs-down). The Seer closes their eyes before the village wakes at dawn.',
    ruleNote:
      'The Seer learns Good vs. Werewolf alignment—never whether a Good player is a Villager, Witch, or Hunter.',
  },
  {
    id: 'day-sheriff',
    phase: 'day',
    stepNumber: 'D-01',
    title: 'Sheriff Election (Day 1)',
    activeRoles: ['Candidates', 'Non-Candidate Voters'],
    moderatorLine:
      '"Anyone wishing to run for Sheriff, raise your hand now. Candidates will speak in order before the village votes."',
    explanation:
      'Before announcing who fell on Night 1, the table holds a Day 1 Sheriff Election. Candidates pitch their alignment—this is where the true Seer and a fake-claiming Werewolf almost always collide.',
    ruleNote:
      'Only players who did NOT run for Sheriff may vote in the election; the winner gains a 1.5× vote weight and sets speaking order.',
  },
  {
    id: 'day-dawn',
    phase: 'day',
    stepNumber: 'D-02',
    title: 'Dawn Report & Last Words',
    activeRoles: ['Moderator', 'Night Victim(s)'],
    moderatorLine:
      '"Everyone, open your eyes. Last night, Player #4 fell—or last night was a peaceful night."',
    explanation:
      'The Moderator announces who was eliminated overnight without revealing their role or cause of death. Night-1 victims deliver a final Last Words speech; victims on later nights exit silently.',
    ruleNote:
      'If a Hunter was eliminated by Werewolves (not Poison), they may immediately reveal their card and fire a final shot.',
  },
  {
    id: 'day-debate',
    phase: 'day',
    stepNumber: 'D-03',
    title: 'Sequential Speeches & Deduction',
    activeRoles: ['All Living Players'],
    moderatorLine:
      '"Discussion begins from the seat chosen by the Sheriff and proceeds around the circle."',
    explanation:
      'Unlike freeform party cross-talk, players speak one at a time on strict turns without interruption. Speakers compare Seer claims, potion clues, and voting contradictions.',
    ruleNote:
      'At any point during daytime speeches, a Werewolf may flip their card to "Self-Destruct," instantly cutting off debate and skipping straight to night.',
  },
  {
    id: 'day-vote',
    phase: 'day',
    stepNumber: 'D-04',
    title: 'Public Vote, Exile & Victory Check',
    activeRoles: ['All Living Voters', 'Sheriff / Idiot / Hunter / Wolf King'],
    moderatorLine: '"Everyone, cast your vote on three: one, two, three!"',
    explanation:
      'The player receiving the most votes (including the Sheriff’s 1.5× ballot) is exiled and gives Last Words. If a Hunter or Wolf King is voted out, they may immediately trigger their final elimination shot before the Moderator checks Side Elimination.',
    ruleNote:
      'If a tie persists after a runoff speech between tied candidates, no one is exiled and night resumes immediately.',
  },
];

export interface GlossaryItem {
  term: string;
  category: string;
  definition: string;
  example: string;
}

export const GLOSSARY_TERMS: GlossaryItem[] = [
  {
    term: 'Gold Water',
    category: 'Seer Verification',
    definition:
      'A player whom a claiming Seer inspected at night and cleared as belonging to the Good team.',
    example: '"I checked Seat #7 last night—they are my Gold Water."',
  },
  {
    term: 'Check-Kill',
    category: 'Seer Accusation',
    definition:
      'A player whom a claiming Seer inspected at night and exposed as a hidden Werewolf.',
    example: '"Seat #3 is a Check-Kill! Exile them on today’s vote."',
  },
  {
    term: 'Silver Water',
    category: 'Night-1 Antidote Save',
    definition:
      'The Night 1 Werewolf victim rescued by the Witch’s Antidote—usually trusted, though a Werewolf self-attack remains possible.',
    example: '"Seat #9 is my Silver Water from Night 1."',
  },
  {
    term: 'Badge Flow',
    category: 'Sheriff Signal Plan',
    definition:
      'A Seer’s pre-announced plan for passing or destroying the Sheriff Badge to encode their next night’s check even if eliminated.',
    example:
      '"If I fall tonight, passing the badge to #5 means #5 is Good; tearing it up means #5 is a Werewolf."',
  },
  {
    term: 'Self-Destruct',
    category: 'Tactical Night-Skip',
    definition:
      'A signature Werewolf move: flipping your card openly during the day to immediately erase remaining speeches and force nightfall.',
    example:
      '"Before the real Seer finishes speaking, Seat #11 self-destructs to block the day’s vote."',
  },
  {
    term: 'Bussing',
    category: 'Deceptive Sacrifice',
    definition:
      'When a Werewolf intentionally votes out and criticizes a fellow packmate to build long-term credibility with the village.',
    example:
      '"Seat #2 led the Day 1 vote against a wolf—everyone trusted them until the final round."',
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
      'Pay closer attention to who voted for whom than to who gave the smoothest speech.',
      'State clear reasoning on your turn so Special Roles can confirm you are solving the puzzle alongside them.',
    ],
  },
  {
    factionName: 'For Special Roles',
    badgeColor: 'indigo',
    headline: 'Time your reveal—speaking too early invites claws, too late costs votes.',
    bullets: [
      'Seers should claim early enough to steer votes (typically in the Day 1 Sheriff race) and explain their inspection logic.',
      'Witches and Guards should avoid overlapping saves on Night 1 and conceal their identities until clues matter.',
      'Hunters need trigger discipline—an impulsive shot can hand Werewolves an instant Side Elimination win.',
    ],
  },
  {
    factionName: 'For Werewolves',
    badgeColor: 'crimson',
    headline: 'Win by splitting trust, not by hiding in total silence.',
    bullets: [
      'Send one packmate into the Sheriff race to contest the Seer claim while others blend in as thoughtful Villagers.',
      'Vary your voting patterns across the four Werewolves so one captured teammate does not expose the rest.',
      'Count remaining Special Roles versus Villagers every round—Side Elimination lets you pivot targets mid-game.',
    ],
  },
];
