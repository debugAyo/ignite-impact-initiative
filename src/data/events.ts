import faithImg from '../assets/images/pillar-faith.png';
import leadershipImg from '../assets/images/pillar-leadership.png';
import mediaImg from '../assets/images/pillar-media.png';
import philanthropyImg from '../assets/images/pillar-philanthropy.png';

export type EventCategory = 'Faith Events' | 'Leadership' | 'Media' | 'Philanthropy';

export interface IgniteEvent {
  id: string;
  title: string;
  category: EventCategory;
  dateLabel: string;
  timeLabel: string;
  location: string;
  format: 'In-Person & Livestream' | 'In-Person' | 'Global Livestream';
  featured?: boolean;
  summary: string;
  image: string;
}

export const EVENTS: IgniteEvent[] = [
  {
    id: 'global-faith-impact-summit-2027',
    title: 'Ignite Global Faith & Impact Summit 2027',
    category: 'Faith Events',
    dateLabel: 'March 20, 2027',
    timeLabel: '9:00 AM WAT',
    location: 'Lagos Main Auditorium & Worldwide Stream',
    format: 'In-Person & Livestream',
    featured: true,
    summary:
      'Our flagship annual gathering uniting leaders, creatives, believers, and changemakers for a catalytic day of faith, worship, strategy, and purpose activation.',
    image: faithImg,
  },
  {
    id: 'leaders-roundtable-q1',
    title: 'Executive Leadership Roundtable: Scaling With Integrity',
    category: 'Leadership',
    dateLabel: 'February 13, 2027',
    timeLabel: '11:00 AM WAT',
    location: 'Victoria Island Hub & Zoom',
    format: 'In-Person & Livestream',
    summary:
      'A high-level dialogue for executives, founders, and emerging leaders focused on ethical decision-making, resilience, and multiplying talent.',
    image: leadershipImg,
  },
  {
    id: 'night-of-fire-and-purpose',
    title: 'Night of Purpose: Worship, Word & Renewal',
    category: 'Faith Events',
    dateLabel: 'April 16, 2027',
    timeLabel: '6:00 PM WAT',
    location: 'Abuja Conference Center & Live',
    format: 'In-Person & Livestream',
    summary:
      'An unforgettable evening of worship, prophetic teaching, and focused prayer designed to rekindle vision and renew strength for the journey ahead.',
    image: faithImg,
  },
  {
    id: 'ignite-media-creators-lab',
    title: 'Ignite Media & Storytellers Forum',
    category: 'Media',
    dateLabel: 'May 8, 2027',
    timeLabel: '10:00 AM WAT',
    location: 'Global Digital Broadcast',
    format: 'Global Livestream',
    summary:
      'Practical workshops for filmmakers, podcasters, writers, and digital broadcasters committed to shaping culture through redemptive storytelling.',
    image: mediaImg,
  },
  {
    id: 'community-hope-outreach',
    title: 'Operation Ignite Hope: Community Empowerment Drive',
    category: 'Philanthropy',
    dateLabel: 'June 5, 2027',
    timeLabel: '8:30 AM WAT',
    location: 'Multiple City Outreach Centers',
    format: 'In-Person',
    summary:
      'Partner with volunteers to distribute educational supplies, family support packs, health check access, and mentorship resources to underserved communities.',
    image: philanthropyImg,
  },
  {
    id: 'next-gen-leadership-convocation',
    title: 'Next-Gen Leadership & Innovation Convocation',
    category: 'Leadership',
    dateLabel: 'July 24, 2027',
    timeLabel: '9:30 AM WAT',
    location: 'Lagos & Regional Watch Parties',
    format: 'In-Person & Livestream',
    summary:
      'Empowering young adults to discover their gifts early, build practical career mastery, and launch initiatives that solve real-world problems.',
    image: leadershipImg,
  },
];
