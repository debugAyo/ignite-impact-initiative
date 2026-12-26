import heroImg from '../assets/images/hero-ignite.png';
import mediaImg from '../assets/images/pillar-media.png';
import faithImg from '../assets/images/pillar-faith.png';
import leadershipImg from '../assets/images/pillar-leadership.png';
import philanthropyImg from '../assets/images/pillar-philanthropy.png';
import communityImg from '../assets/images/about-community.png';

export type MediaCategory = 'Keynotes & Faith' | 'Podcasts' | 'Impact Films' | 'Articles';

export interface MediaItem {
  id: string;
  title: string;
  category: MediaCategory;
  durationOrReadTime: string;
  date: string;
  series: string;
  excerpt: string;
  body: string[];
  image: string;
}

export const MEDIA_ITEMS: MediaItem[] = [
  {
    id: 'architecture-of-potential',
    title: 'The Architecture of Potential: Why 2 Billion Lives Matter',
    category: 'Keynotes & Faith',
    durationOrReadTime: '38 min watch',
    date: 'December 2026',
    series: 'Flagship Keynote',
    excerpt:
      'An electrifying keynote unpacking how conviction, disciplined leadership, media scale, and compassion unlock dormant greatness at global scale.',
    body: [
      'Every human life carries a seed of contribution waiting for clarity, mentorship, and opportunity. When millions live beneath their potential, families, cities, and nations pay the hidden cost.',
      'In this flagship message, Ignite Impact Initiative lays out the blueprint behind the 2-billion-person mandate: equipping leaders who multiply, creating faith moments that awaken conviction, harnessing media to carry hope across borders, and practicing philanthropy that restores dignity.',
    ],
    image: heroImg,
  },
  {
    id: 'ignite-voices-ep12',
    title: 'Building High-Trust Teams Without Losing Your Soul',
    category: 'Podcasts',
    durationOrReadTime: '44 min listen',
    date: 'November 2026',
    series: 'Ignite Voices Podcast · Ep. 12',
    excerpt:
      'Candid conversation on character under pressure, mentoring the next generation of leaders, and leading institutions built to outlive their founders.',
    body: [
      'Sustainable impact requires more than charisma. It demands systems of accountability, humility, and unwavering integrity.',
      'Our studio hosts explore practical habits for navigating rapid growth while staying deeply anchored in purpose and service.',
    ],
    image: mediaImg,
  },
  {
    id: 'faith-in-the-marketplace',
    title: 'Faith That Works: Bringing Purpose Into Every Room',
    category: 'Keynotes & Faith',
    durationOrReadTime: '29 min watch',
    date: 'November 2026',
    series: 'Faith & Purpose Series',
    excerpt:
      'Practical wisdom for living out faith with excellence across boardrooms, studios, classrooms, and communities.',
    body: [
      'Faith was never designed to remain locked behind auditorium doors. It shines brightest in how we serve people, steward resources, solve problems, and lead with compassion.',
      'Discover how daily spiritual grounding fuels courage, creativity, and resilient leadership.',
    ],
    image: faithImg,
  },
  {
    id: 'stories-of-hope-doc',
    title: 'Spark to Flame: Inside Our Community Empowerment Drives',
    category: 'Impact Films',
    durationOrReadTime: '14 min film',
    date: 'October 2026',
    series: 'Original Short Documentary',
    excerpt:
      'A behind-the-scenes look at volunteers, educators, and donors turning strategic generosity into tangible transformation.',
    body: [
      'True philanthropy goes beyond charity—it builds capacity, restores hope, and unlocks long-term independence.',
      'Follow our outreach teams as they partner with local communities to deliver educational tools, mentorship, and critical relief.',
    ],
    image: philanthropyImg,
  },
  {
    id: 'leading-at-scale-article',
    title: 'Four Disciplines of Leaders Who Multiply Other Leaders',
    category: 'Articles',
    durationOrReadTime: '6 min read',
    date: 'October 2026',
    series: 'Ignite Editorial',
    excerpt:
      'How to shift from being the hero of every project to building ecosystems where others discover and maximize their potential.',
    body: [
      '1. Clarify the vision until everyone can carry it. 2. Delegate ownership, not just tasks. 3. Model character consistently in private and public. 4. Celebrate the growth of others louder than your own wins.',
      'When leadership multiplies, a single spark becomes a global movement capable of reaching billions.',
    ],
    image: leadershipImg,
  },
  {
    id: 'generation-of-builders',
    title: 'A Generation of Builders: Reimagining Global Influence',
    category: 'Impact Films',
    durationOrReadTime: '19 min film',
    date: 'September 2026',
    series: 'Ignite Global Stories',
    excerpt:
      'Voices from emerging leaders, creatives, and philanthropists uniting across borders to ignite purposeful change.',
    body: [
      'Across cities and time zones, a generation is refusing passivity. Armed with faith, competence, and media tools, they are building communities of hope and excellence.',
      'This short film captures the heartbeat of the Ignite Impact movement.',
    ],
    image: communityImg,
  },
];
