import type { LucideIcon } from 'lucide-react';

export interface Product {
  icon: LucideIcon;
  name: string;
  description: string;
  features: string[];
  price: string;
  priceDetail: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  title: string;
  company: string;
  logoId: string;
}
