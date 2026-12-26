export interface ProgramTrack {
  id: string;
  tag: string;
  title: string;
  duration: string;
  format: string;
  audience: string;
  description: string;
  outcomes: string[];
}

export const PROGRAMS: ProgramTrack[] = [
  {
    id: 'ignite-fellowship',
    tag: 'Flagship Fellowship',
    title: 'Ignite Global Leadership Fellowship',
    duration: '12 Weeks',
    format: 'Hybrid · Cohorts',
    audience: 'Emerging Leaders (Ages 20–35)',
    description:
      'An intensive leadership accelerator combining ethical governance, strategic thinking, public communication, and real-world community capstone execution.',
    outcomes: [
      'Master personal vision, discipline, and influence frameworks',
      'Lead a measurable social or organizational impact project',
      'Gain direct access to senior mentors and global alumni network',
    ],
  },
  {
    id: 'founders-executives-lab',
    tag: 'Executive Track',
    title: 'Purpose-Driven Founders & Executives Lab',
    duration: '8 Weeks',
    format: 'Executive Masterclasses',
    audience: 'Entrepreneurs & Team Leads',
    description:
      'Designed for builders scaling teams, enterprises, and ministries with integrity. Focuses on operational excellence, people development, and legacy impact.',
    outcomes: [
      'Build scalable leadership systems and high-trust culture',
      'Align commercial strategy with mission-driven social value',
      'Peer advisory roundtables with seasoned operators',
    ],
  },
  {
    id: 'mentorship-circles',
    tag: 'Mentorship',
    title: 'Ignite Mentorship Circles',
    duration: '6 Months',
    format: 'Virtual & City Hubs',
    audience: 'Professionals & Creatives',
    description:
      'Small-group mentorship pods pairing high-potential individuals with proven leaders across technology, faith, education, media, and business.',
    outcomes: [
      'Monthly guided growth milestones and accountability',
      'Personalized potential discovery and career mapping',
      'Cross-industry collaboration and sponsorship opportunities',
    ],
  },
  {
    id: 'campus-community-accelerator',
    tag: 'Next Generation',
    title: 'Next-Gen & Campus Leaders Accelerator',
    duration: '6 Weeks',
    format: 'In-Person & Live Stream',
    audience: 'Young Adults & Community Organizers',
    description:
      'Equips the next generation to discover their voice early, build healthy character, organize impactful initiatives, and lead with confidence on every campus and city.',
    outcomes: [
      'Hands-on communication, teamwork, and civic leadership labs',
      'Starter toolkit to launch local impact chapters',
      'Certificate of leadership completion and annual summit pass',
    ],
  },
];

export const LEADERSHIP_PILLARS_STATS = [
  { value: '4', label: 'Core Leadership Tracks' },
  { value: '12+', label: 'Curriculum Modules' },
  { value: '1:1', label: 'Mentorship & Coaching' },
  { value: 'Global', label: 'Alumni Community' },
];
