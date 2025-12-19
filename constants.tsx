
import { Service, NavItem, Testimonial } from './types';

export const COMPANY_NAME = "Digital Dinesh";
export const ADDRESS = "Vipin Garden, Uttam Nagar, New Delhi - 110059";
export const PHONE = "+91 8854044852";
export const EMAIL = "dinesh1033kumar@gmail.com";

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/infinity_dinesh?igsh=MW05dTI0b2Y4bnozbQ==",
  linkedin: "https://www.linkedin.com/in/dinesh-yadav-35006915b",
  facebook: "https://www.facebook.com/infinitydinesh",
};

export const SERVICES: Service[] = [
  {
    id: 'seo',
    title: 'SEO Mastery',
    description: 'Dominate search results and drive high-intent organic traffic to your business with our advanced optimization techniques.',
    longDescription: 'Our SEO strategy goes beyond keywords. We focus on technical excellence, content relevance, and authoritative link building to ensure long-term visibility on search engines.',
    benefits: ['Sustainable Organic Traffic', 'Higher Trust & Credibility', 'Cost-effective Lead Generation'],
    process: [
      { step: 'Audit', text: 'Deep dive into technical SEO and competitor landscape.' },
      { step: 'Strategy', text: 'Keyword mapping and content planning.' },
      { step: 'Execution', text: 'On-page optimization and quality backlink acquisition.' }
    ],
    caseStudy: { title: 'Local E-commerce Growth', result: '300% increase in organic sales within 6 months.' },
    icon: 'fa-solid fa-magnifying-glass-chart',
    color: 'bg-blue-600'
  },
  {
    id: 'ppc',
    title: 'Google & Meta Ads',
    description: 'Scale fast with high-converting paid campaigns on Google, Facebook, and Instagram designed for maximum ROI.',
    longDescription: 'We manage multi-channel paid campaigns using advanced audience targeting and A/B testing to ensure every rupee spent contributes to your bottom line.',
    benefits: ['Immediate Lead Generation', 'Precision Targeting', 'Scalable ROI'],
    process: [
      { step: 'Setup', text: 'Pixel integration and conversion tracking setup.' },
      { step: 'Creative', text: 'High-converting ad copy and visual design.' },
      { step: 'Optimization', text: 'Continuous bid management and audience refining.' }
    ],
    caseStudy: { title: 'Real Estate Campaign', result: 'Generated 450+ qualified leads at ₹25 per lead.' },
    icon: 'fa-solid fa-bullseye',
    color: 'bg-orange-500'
  },
  {
    id: 'social',
    title: 'Social Media Growth',
    description: 'We manage your brand presence, create viral content, and build a community that loves your products.',
    longDescription: 'Social media is about storytelling and engagement. We help brands build a loyal community through consistent, high-quality content and proactive interaction.',
    benefits: ['Brand Loyalty', 'Viral Reach Potential', 'Community Engagement'],
    process: [
      { step: 'Analysis', text: 'Identifying where your target audience hangs out.' },
      { step: 'Content', text: 'Creating reels, posts, and stories that resonate.' },
      { step: 'Engagement', text: 'Daily management and community building.' }
    ],
    caseStudy: { title: 'Lifestyle Brand Launch', result: 'Grew from 0 to 50k followers in 4 months with 8% engagement.' },
    icon: 'fa-solid fa-share-nodes',
    color: 'bg-pink-500'
  },
  {
    id: 'web',
    title: 'Premium Web Design',
    description: 'Custom, lightning-fast websites that turn visitors into customers. Built with SEO and speed in mind.',
    longDescription: 'Your website is your digital storefront. We build high-performance, responsive sites that provide a seamless user experience across all devices.',
    benefits: ['High Conversion Rates', 'Lightning Fast Speeds', 'Modern Brand Identity'],
    process: [
      { step: 'Design', text: 'UI/UX prototyping based on user behavior.' },
      { step: 'Build', text: 'Development using modern frameworks (Next.js/React).' },
      { step: 'Launch', text: 'Rigorous testing and performance optimization.' }
    ],
    caseStudy: { title: 'Legal Firm Portal', result: 'Reduced bounce rate by 60% and doubled inquiry volume.' },
    icon: 'fa-solid fa-code',
    color: 'bg-indigo-600'
  },
  {
    id: 'app',
    title: 'App Development',
    description: 'Native and hybrid mobile applications for iOS and Android that provide a seamless user experience.',
    longDescription: 'We create mobile apps that are functional, intuitive, and robust. From ideation to app store deployment, we handle the entire lifecycle.',
    benefits: ['Customer Retention', 'Personalized Experience', 'Offline Accessibility'],
    process: [
      { step: 'Ideation', text: 'Feature list definition and user flow mapping.' },
      { step: 'Coding', text: 'Clean, scalable code using Flutter or React Native.' },
      { step: 'Deployment', text: 'Play Store and App Store submission.' }
    ],
    caseStudy: { title: 'Fintech Wallet', result: 'Successfully launched with 10k+ downloads in the first week.' },
    icon: 'fa-solid fa-mobile-screen-button',
    color: 'bg-emerald-500'
  },
  {
    id: 'design',
    title: 'Graphic Design',
    description: 'Stunning visuals, logos, and brand identity materials that make your business stand out from the competition.',
    longDescription: 'Visual communication is the heartbeat of a brand. We provide world-class designs that capture attention and communicate your brand values effectively.',
    benefits: ['Memorable Brand Image', 'Professional Aesthetic', 'Consistency Across Media'],
    process: [
      { step: 'Moodboard', text: 'Defining colors, fonts, and overall brand vibe.' },
      { step: 'Drafting', text: 'Creating multiple concepts for your review.' },
      { step: 'Finalizing', text: 'High-resolution assets for print and digital.' }
    ],
    caseStudy: { title: 'Restaurant Rebranding', result: 'New visual identity increased footfall by 35% through better social appeal.' },
    icon: 'fa-solid fa-palette',
    color: 'bg-rose-500'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "CEO",
    company: "Delhi Tech Solutions",
    content: "Digital Dinesh transformed our online presence in just 3 months. Our lead generation increased by 200% after implementing their SEO strategy. Truly the best in Uttam Nagar!",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 2,
    name: "Priya Verma",
    role: "Marketing Head",
    company: "Luxe Fashion Hub",
    content: "The creativity and data-driven approach of Dinesh's team are unmatched. Our Instagram engagement sky-rocketed, and we saw immediate ROI from our Meta ads.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 3,
    name: "Amit Gupta",
    role: "Founder",
    company: "Gourmet Foods Delhi",
    content: "Working with Digital Dinesh was a game-changer. They built a premium website for us that our customers love. Professional, prompt, and highly skilled.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"
  }
];

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'AI Strategy', href: '#ai-strategy' },
  { label: 'Contact', href: '#contact' },
];
