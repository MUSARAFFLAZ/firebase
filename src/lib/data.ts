import type { Product, Testimonial } from '@/lib/types';
import { Server, Database, HardDrive, ShieldCheck, Zap, Users, Clock } from 'lucide-react';

export const products: Product[] = [
  {
    icon: Server,
    name: 'Enterprise Compute',
    description: 'High-performance, scalable virtual servers to run your most demanding enterprise workloads.',
    features: [
      '99.99% Uptime SLA',
      'Advanced Security Features',
      'Global Data Centers',
      'Pay-as-you-go pricing',
    ],
    price: '$0.05',
    priceDetail: 'per vCPU/hour',
  },
  {
    icon: HardDrive,
    name: 'Object Storage',
    description: 'Secure, durable, and highly-scalable object storage for your unstructured data.',
    features: [
      'Industry-leading durability',
      'Data encryption at rest & in transit',
      'Lifecycle management policies',
      'Worldwide content delivery network',
    ],
    price: '$0.023',
    priceDetail: 'per GB/month',
  },
  {
    icon: Database,
    name: 'Managed Database',
    description: 'Fully-managed relational and NoSQL databases to power your applications.',
    features: [
      'Automated Backups & Patching',
      'High Availability & Read Replicas',
      'Vertical & Horizontal Scaling',
      'PostgreSQL, MySQL, and NoSQL options',
    ],
    price: '$0.02',
    priceDetail: 'per DB-hour',
  },
];

export const features = [
    {
        icon: Zap,
        title: "Fast onboarding",
        description: "Get your new team members up and running in days, not weeks. Our streamlined process ensures a smooth and efficient start."
    },
    {
        icon: Users,
        title: "Access to top-tier talent",
        description: "We connect you with a curated network of experienced professionals, ensuring you get the best fit for your team."
    },
    {
        icon: Clock,
        title: "Flexible contracts",
        description: "Scale your team up or down as needed with our flexible contract options, giving you the agility to adapt to changing project demands."
    }
];

export const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    quote:
      'Venator transformed our hiring process. We onboarded a senior engineer in just 5 days, a process that used to take us months. The quality of talent is exceptional.',
    name: 'Jane Doe',
    title: 'CTO, Innovate Inc.',
    company: 'Innovate Inc.',
    logoId: 'logo-quantum-inc',
  },
  {
    id: 'testimonial-2',
    quote:
      'The flexibility Venator offers is a game-changer. We can scale our team based on project needs without the overhead of traditional hiring.',
    name: 'John Smith',
    title: 'Head of Engineering, Future Systems',
    company: 'Future Systems',
    logoId: 'logo-stellar-solutions',
  },
  {
    id: 'testimonial-3',
    quote:
      "We've been consistently impressed with the caliber of engineers from Venator. They integrate seamlessly with our team and contribute from day one.",
    name: 'Emily Johnson',
    title: 'CISO, SecureSoft',
    company: 'SecureSoft',
    logoId: 'logo-apex-dynamics',
  },
];
