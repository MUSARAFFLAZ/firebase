'use client';

import { Button } from '@/components/ui/button';
import { Mountain } from 'lucide-react';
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
        isScrolled ? 'bg-background/80 backdrop-blur-md border-b border-border' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <Mountain className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold text-white">TechStar Marketing</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link href="#features" className="text-muted-foreground hover:text-white transition-colors">Features</Link>
            <Link href="#testimonials" className="text-muted-foreground hover:text-white transition-colors">Testimonials</Link>
            <Link href="#" className="text-muted-foreground hover:text-white transition-colors">About</Link>
        </nav>
        <div className="flex items-center gap-4">
            <Button asChild className="rounded-full">
              <Link href="/portal">Client Portal</Link>
            </Button>
        </div>
      </div>
    </header>
  );
}
