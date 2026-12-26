export const SITE = {
  name: 'Ignite Impact Initiative',
  shortName: 'IGNITE',
  tagline: 'Discover. Maximize. Transform.',
  vision:
    'Our vision is to help 2 billion people discover and maximize their potential.',
  mission:
    'Our mission is to help 2 billion people discover and maximize their potential through leadership programmes, faith events, the media, and philanthropy.',
  contact: {
    email: 'igniteimpactinitiative@gmail.com',
    phoneDisplay: '08135456993',
    phoneHref: 'tel:+2348135456993',
    whatsappHref: 'https://wa.me/2348135456993?text=Hello%20Ignite%20Impact%20Initiative%2C%20I%20would%20love%20to%20connect.',
    location: 'Nigeria · Global Reach',
    hours: 'Mon – Fri · 9:00 AM – 6:00 PM WAT',
  },
  socials: [
    { label: 'Instagram', href: '#instagram', handle: '@igniteimpactinitiative' },
    { label: 'YouTube', href: '#youtube', handle: 'Ignite Impact TV' },
    { label: 'X (Twitter)', href: '#x', handle: '@igniteimpact_' },
    { label: 'LinkedIn', href: '#linkedin', handle: 'Ignite Impact Initiative' },
  ],
  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Leadership', to: '/programs' },
    { label: 'Faith Events', to: '/events' },
    { label: 'Media', to: '/media' },
    { label: 'Philanthropy', to: '/philanthropy' },
    { label: 'Contact', to: '/contact' },
  ],
  featuredSummitDate: '2027-03-20T09:00:00+01:00',
} as const;
