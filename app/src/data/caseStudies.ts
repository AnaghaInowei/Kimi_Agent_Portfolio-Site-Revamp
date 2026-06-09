export interface CaseStudy {
  slug: string;
  name: string;
  tagline: string;
  client: string;
  industry: string;
  location: string;
  liveUrl: string;
  tags: string[];
  heroImage: string;
  problem: {
    title: string;
    description: string;
    painPoints: string[];
  };
  solution: {
    title: string;
    description: string;
    highlights: string[];
  };
  result: {
    title: string;
    description: string;
    metrics: { label: string; value: string }[];
    testimonial?: {
      quote: string;
      author: string;
      role: string;
    };
  };
}

import udemeilityImg from '../assets/images/project-udemeility.webp';
import okikeImg from '../assets/images/project-okike.webp';

export const caseStudies: CaseStudy[] = [
  {
    slug: 'udemility-electrical',
    name: 'Udemeility Electrical',
    tagline: 'A trust-first website for a Port Harcourt electrical contractor',
    client: 'Udemeility Electrical Services',
    industry: 'Electrical Contracting',
    location: 'Port Harcourt, Nigeria',
    liveUrl: 'https://udemility-site.vercel.app',
    tags: ['HTML', 'Tailwind CSS'],
    heroImage: udemeilityImg,
    problem: {
      title: 'Invisible in a crowded market',
      description:
        'Udemeility Electrical Services had been operating for years with a solid reputation offline, but their digital presence was non-existent. In a market where every electrical contractor looks the same — generic templates, stock photos, and zero personality — they needed a website that would actually reflect the quality of their work.',
      painPoints: [
        'No website to point potential clients to',
        'Competitors with cookie-cutter templates set a low bar',
        'No way to showcase the range of domestic, commercial, and industrial services online',
        'Potential clients had no digital touchpoint to verify credibility',
      ],
    },
    solution: {
      title: 'Built for trust, designed to stand out',
      description:
        'I designed and built a single-page experience that puts trust front and center. Every section was crafted to answer one question: "Can I trust these people with my electrical project?" The site walks visitors through services, past work, and a clear path to contact — all without feeling like a sales pitch.',
      highlights: [
        'Clean, professional layout that breaks away from contractor clichés',
        'Service breakdown covering 12+ specializations — from domestic installs to ELV systems',
        'Project gallery showcasing real completed work',
        'Direct contact integration with WhatsApp and phone for instant reach',
        'Responsive design that works perfectly on mobile — where most clients browse',
      ],
    },
    result: {
      title: 'A website the client is proud of',
      description:
        'The site went live and immediately became a credibility asset. The client now has a professional link to share with prospects, and the testimonial speaks for itself.',
      metrics: [
        { label: 'Services Showcased', value: '12+' },
        { label: 'Pages', value: '1' },
        { label: 'Mobile Optimized', value: '100%' },
        { label: 'Load Time', value: '<2s' },
      ],
      testimonial: {
        quote:
          'Thank you so much, Mr Inowei David, for the website — it\'s a professional one. The best of its kind. Myself and the company appreciate your endless effort in putting all of it together.',
        author: 'Udemeility Electrical Services',
        role: 'Client',
      },
    },
  },
  {
    slug: 'okike-plc',
    name: 'Okike PLC',
    tagline: 'A premium digital presence for a Port Harcourt architectural firm',
    client: 'Okike PLC',
    industry: 'Architecture & Interior Design',
    location: 'Port Harcourt, Nigeria',
    liveUrl: 'https://my-project-okike.netlify.app/',
    tags: ['React', 'Tailwind CSS', 'Framer Motion'],
    heroImage: okikeImg,
    problem: {
      title: 'A world-class firm with a forgettable online presence',
      description:
        'Okike PLC is an architectural firm whose interior work speaks for itself — refined, meticulous, premium. But their old site didn\'t convey any of that. It looked like every other corporate template, and it wasn\'t doing justice to the caliber of projects they deliver.',
      painPoints: [
        'Existing site felt generic and failed to communicate premium positioning',
        'No structured way to present services, portfolio, and process to prospects',
        'Potential clients couldn\'t experience the quality of work through the old site',
        'Missing scroll-driven storytelling that architecture portfolios thrive on',
      ],
    },
    solution: {
      title: 'A multi-page experience as refined as their work',
      description:
        'I built a React-powered multi-page site with scroll-triggered animations that guide visitors through Okike\'s world — from services to portfolio to process. Every interaction was designed to feel intentional, mirroring the care they put into their architectural work.',
      highlights: [
        'Multi-page architecture with dedicated sections for services, portfolio, and process',
        'Scroll-triggered Framer Motion animations that reveal content as you explore',
        'Visual hierarchy that builds trust at every scroll — from credibility signals to project showcases',
        'Responsive design optimized for both desktop presentation and mobile discovery',
        'Clean, modern aesthetic that positions Okike as the premium choice in their market',
      ],
    },
    result: {
      title: 'A digital presence that matches the brand',
      description:
        'Okike PLC now has a website that feels as refined as their interior work. The site serves as a digital portfolio and trust-building tool, giving prospects a reason to choose them over competitors.',
      metrics: [
        { label: 'Pages Built', value: '4+' },
        { label: 'Animations', value: '15+' },
        { label: 'Mobile Optimized', value: '100%' },
        { label: 'Tech Stack', value: 'React' },
      ],
      testimonial: {
        quote:
          'A modern website for an architectural firm that reflects their brand and helps them connect with clients.',
        author: 'Project Outcome',
        role: 'Summary',
      },
    },
  },
];