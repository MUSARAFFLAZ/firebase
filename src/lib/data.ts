import type { Testimonial } from '@/lib/types';
import { Code, Search, LineChart } from 'lucide-react';

export const features = [
    {
        icon: Code,
        title: "Website Development",
        description: "We build fast, responsive, and beautiful websites that captivate your audience and are optimized for conversions."
    },
    {
        icon: Search,
        title: "SEO Optimization",
        description: "Climb to the top of search engine rankings with our proven SEO strategies, driving organic traffic to your site."
    },
    {
        icon: LineChart,
        title: "Digital Marketing",
        description: "From social media to PPC campaigns, we create comprehensive marketing plans to elevate your brand and boost your ROI."
    }
];

export const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    quote:
      'TechStar Marketing completely revamped our online presence. Our traffic is up 300% and our conversion rates have doubled. Incredible results!',
    name: 'Sarah Johnson',
    title: 'CEO, Stellar Solutions',
    company: 'Stellar Solutions',
    logoId: 'logo-stellar-solutions',
  },
  {
    id: 'testimonial-2',
    quote:
      "The team at TechStar is second to none. Their SEO expertise put us on the first page of Google for our top keywords within months.",
    name: 'Mike Chen',
    title: 'Founder, Apex Dynamics',
    company: 'Apex Dynamics',
    logoId: 'logo-apex-dynamics',
  },
  {
    id: 'testimonial-3',
    quote:
      "Our new website is not only stunning but also incredibly fast. The user experience has improved dramatically, and so have our sales.",
    name: 'Jessica Rodriguez',
    title: 'Marketing Director, Quantum Inc.',
    company: 'Quantum Inc.',
    logoId: 'logo-quantum-inc',
  },
];
