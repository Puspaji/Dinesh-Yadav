
export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  benefits: string[];
  process: { step: string; text: string }[];
  caseStudy: { title: string; result: string };
  icon: string;
  color: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  image: string;
}
