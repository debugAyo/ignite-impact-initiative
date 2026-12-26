import leadershipImg from '../assets/images/pillar-leadership.png';
import faithImg from '../assets/images/pillar-faith.png';
import mediaImg from '../assets/images/pillar-media.png';
import philanthropyImg from '../assets/images/pillar-philanthropy.png';

export interface Pillar {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  to: string;
  image: string;
  highlights: string[];
}

export const PILLARS: Pillar[] = [
  {
    id: 'leadership',
    number: '01',
    title: 'Leadership Programmes',
    shortTitle: 'Leadership',
    summary:
      'Equipping emerging and established leaders with character, strategy, and execution tools to transform institutions and nations.',
    description:
      'Through intensive fellowships, executive mentorship circles, and practical bootcamps, we raise principled leaders who multiply potential across business, governance, education, and community life.',
    to: '/programs',
    image: leadershipImg,
    highlights: ['Executive Fellowships', 'Mentorship Circles', 'Campus & Youth Tracks'],
  },
  {
    id: 'faith',
    number: '02',
    title: 'Faith Events',
    shortTitle: 'Faith Events',
    summary:
      'High-impact gatherings, summits, and worship experiences that awaken conviction, clarity of purpose, and lasting renewal.',
    description:
      'From regional conferences to global digital summits, our faith events unite thousands around truth, hope, spiritual formation, and actionable calling.',
    to: '/events',
    image: faithImg,
    highlights: ['Annual Global Summit', 'City Revival Nights', 'Purpose & Prayer Gatherings'],
  },
  {
    id: 'media',
    number: '03',
    title: 'The Media',
    shortTitle: 'The Media',
    summary:
      'Broadcasting transformative ideas, documentaries, podcasts, and daily wisdom designed to reach billions across screens worldwide.',
    description:
      'Media is our force multiplier toward 2 billion lives. We produce cinematic storytelling, keynote series, and digital broadcasts that shift culture and ignite ambition.',
    to: '/media',
    image: mediaImg,
    highlights: ['Ignite Podcast Network', 'Original Documentaries', 'Keynote Broadcasts'],
  },
  {
    id: 'philanthropy',
    number: '04',
    title: 'Philanthropy',
    shortTitle: 'Philanthropy',
    summary:
      'Strategic generosity that removes barriers—funding scholarships, community relief, mentorship access, and sustainable empowerment.',
    description:
      'Potential thrives where opportunity meets compassion. Our philanthropic arm invests directly in education, vulnerable families, health drives, and grassroots empowerment projects.',
    to: '/philanthropy',
    image: philanthropyImg,
    highlights: ['Scholarships & Kits', 'Community Relief', 'Empowerment Grants'],
  },
];
