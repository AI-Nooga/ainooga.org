export interface SponsorTier {
  name: string;
  amount: string;
  reach: string;
  /** Lead-in line, e.g. "Everything in Event, plus:" */
  inherits?: string;
  benefits: string[];
  /** Visual weight of the card: one meetup, a stretch of meetups, a year, or the top tier. */
  level: 'meetup' | 'stretch' | 'year' | 'hero';
}

/** One row of the season strip: which months a tier covers. */
export interface SeasonSpan {
  name: string;
  amount: string;
  /** Zero-based month the bar starts in. */
  start: number;
  /** Number of months the bar covers. */
  months: number;
  label: string;
  level: SponsorTier['level'];
}

export const seasonMonths = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export const sponsorStats: { value: string; label: string }[] = [
  { value: '230+', label: 'members' },
  { value: '~200', label: 'people at our events so far' },
  { value: '30+', label: 'at each workshop' },
  { value: 'Monthly', label: 'third-Saturday meetups' },
];

export const seasonSpans: SeasonSpan[] = [
  {
    name: 'One meetup',
    amount: 'Supporter to Presenting',
    start: 2,
    months: 1,
    label: '1 meetup',
    level: 'meetup',
  },
  {
    name: 'Quarterly',
    amount: '$2,400',
    start: 1,
    months: 3,
    label: '3 meetups',
    level: 'stretch',
  },
  {
    name: 'Half-Year',
    amount: '$4,800',
    start: 1,
    months: 6,
    label: '6 meetups',
    level: 'stretch',
  },
  {
    name: 'Yearly',
    amount: '$9,600',
    start: 0,
    months: 12,
    label: 'Every meetup, all year',
    level: 'year',
  },
  {
    name: 'Hero',
    amount: '$14,000',
    start: 0,
    months: 12,
    label: 'All year, plus four regional emails',
    level: 'hero',
  },
];

export const sponsorTiers: SponsorTier[] = [
  {
    name: 'Supporter',
    amount: '$300',
    reach: 'One meetup',
    benefits: ['Your slide in the meetup deck'],
    level: 'meetup',
  },
  {
    name: 'Event',
    amount: '$600',
    reach: 'One meetup',
    inherits: 'Everything in Supporter, plus:',
    benefits: ['Up to five minutes on stage, with your slide'],
    level: 'meetup',
  },
  {
    name: 'Presenting',
    amount: '$1,200',
    reach: 'One meetup',
    inherits: 'Everything in Event, plus:',
    benefits: ['"Presented by" credit for the meetup'],
    level: 'meetup',
  },
  {
    name: 'Quarterly',
    amount: '$2,400',
    reach: 'Three meetups',
    inherits: 'Everything in Presenting, plus:',
    benefits: [
      '"Presented by" at every meetup in the quarter',
      'A table at each event',
      'A Discord invite for your representative to meet our talent',
      'Your banner on our site and event pages',
    ],
    level: 'stretch',
  },
  {
    name: 'Half-Year',
    amount: '$4,800',
    reach: 'Six meetups',
    benefits: [
      'Everything in Quarterly, for six months',
      'A custom talk or workshop for your team',
    ],
    level: 'stretch',
  },
  {
    name: 'Yearly',
    amount: '$9,600',
    reach: 'Every meetup for a year',
    benefits: [
      'Everything in Half-Year, for twelve months',
      'The header banner on our site',
      'Title credit on a flagship event like the February War Games',
      'A second custom talk or workshop',
      'First right to renew',
    ],
    level: 'year',
  },
  {
    name: 'Hero',
    amount: '$14,000',
    reach: 'Every meetup for a year, plus the whole Southeast',
    benefits: [
      'Everything in Yearly',
      "Your sponsorship featured in a quarterly email to the AI Collective's Southeast region: 6,100+ members across 23 chapters in seven states",
    ],
    level: 'hero',
  },
];

export const sponsorOffers: string[] = [
  'A custom talk or workshop for your team',
  'A teaching talk at a meetup',
  '"Presented by" credit on a meetup',
  'Title credit on a flagship event',
  'A named prize you hand out',
  'Up to five minutes on stage',
  'Your slide in the deck',
  'A table at the event',
  'Your tools or credits in a hands-on session',
  'Thanks from stage and on the event page',
  'Your name or logo on our site',
  'A thank-you post',
  'A hiring or opportunity shout-out',
  'First right to renew',
];

export const sponsorFunds: { name: string; detail: string }[] = [
  { name: 'Food', detail: 'Every meetup is fed' },
  { name: 'Space', detail: 'Makerspace access and larger venues when we outgrow it' },
  { name: 'Compute', detail: 'GPUs and API credits for hands-on sessions' },
  { name: 'Prizes', detail: 'Rewards for game jams and the War Games' },
  { name: 'Guest speakers', detail: 'Bringing in experts to teach and talk' },
];

export const sponsorRules: string[] = [
  "Sponsor talks teach. They don't sell.",
  'Organizers own the programming.',
  'We never share attendee lists. Members opt in to connect with you.',
  'Support goes to AI Nooga here in Chattanooga.',
];

export const sponsorContactEmail = 'john@ardea.io';
