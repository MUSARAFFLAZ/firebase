'use client';

import { Button } from '@/components/ui/button';
import { Briefcase } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        isScrolled ? 'bg-[#050505]/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <Briefcase className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold text-white">Venator</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
           <Link href="#features" className="text-muted-foreground hover:text-white transition-colors">Features</Link>
           <Link href="#testimonials" className="text-muted-foreground hover:text-white transition-colors">Testimonials</Link>
           <Link href="#" className="text-muted-foreground hover:text-white transition-colors">Pricing</Link>
        </nav>
        <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden md:inline-flex text-white hover:bg-white/10 hover:text-white">Sign In</Button>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full">
              Book a Call
            </Button>
        </div>
      </div>
    </header>
  );
}
