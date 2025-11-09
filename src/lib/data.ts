import type { Product, Testimonial } from '@/lib/types';
import { Server, Database, HardDrive, ShieldCheck } from 'lucide-react';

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

export const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    quote:
      'Enterprise Cloudfront provided the scalable infrastructure we needed to grow our business by 300% year-over-year. Their reliability and support are second to none.',
    name: 'Jane Doe',
    title: 'CTO, Quantum Inc.',
    company: 'Quantum Inc.',
    logoId: 'logo-quantum-inc',
  },
  {
    id: 'testimonial-2',
    quote:
      'Migrating to Enterprise Cloudfront was seamless. We saw an immediate 40% reduction in our infrastructure costs and a significant improvement in performance for our global user base.',
    name: 'John Smith',
    title: 'Head of Engineering, Stellar Solutions',
    company: 'Stellar Solutions',
    logoId: 'logo-stellar-solutions',
  },
  {
    id: 'testimonial-3',
    quote:
      'The security and compliance features of Enterprise Cloudfront are critical for our industry. We trust them with our most sensitive data, and they have consistently exceeded our expectations.',
    name: 'Emily Johnson',
    title: 'CISO, Apex Dynamics',
    company: 'Apex Dynamics',
    logoId: 'logo-apex-dynamics',
  },
];
