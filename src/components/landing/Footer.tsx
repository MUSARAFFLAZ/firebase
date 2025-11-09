import { Mountain } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  const footerLinks = [
    { title: 'Home', href: '#' },
    { title: 'About', href: '#' },
    { title: 'Services', href: '#' },
    { title: 'Contact', href: '#' },
  ];

  return (
    <footer className="border-t border-white/10 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col items-start">
            <Link href="/" className="flex items-center gap-2">
              <Mountain className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold text-white">TechStar Marketing</span>
            </Link>
            <p className="mt-4 text-muted-foreground">
              Your partner in digital growth.
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
              <div>
                <h3 className="font-semibold text-white">Services</h3>
                <ul className="mt-4 space-y-2">
                  <li><Link href="#" className="text-muted-foreground hover:text-white">Web Development</Link></li>
                  <li><Link href="#" className="text-muted-foreground hover:text-white">SEO</Link></li>
                  <li><Link href="#" className="text-muted-foreground hover:text-white">Content Marketing</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-white">Company</h3>
                <ul className="mt-4 space-y-2">
                  <li><Link href="#" className="text-muted-foreground hover:text-white">About Us</Link></li>
                  <li><Link href="#" className="text-muted-foreground hover:text-white">Careers</Link></li>
                  <li><Link href="#" className="text-muted-foreground hover:text-white">Blog</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-white">Legal</h3>
                <ul className="mt-4 space-y-2">
                  <li><Link href="#" className="text-muted-foreground hover:text-white">Privacy Policy</Link></li>
                  <li><Link href="#" className="text-muted-foreground hover:text-white">Terms of Service</Link></li>
                </ul>
              </div>
               <div>
                <h3 className="font-semibold text-white">Follow Us</h3>
                <ul className="mt-4 space-y-2">
                  <li><a href="#" className="text-muted-foreground hover:text-white">Twitter</a></li>
                  <li><a href="#" className="text-muted-foreground hover:text-white">LinkedIn</a></li>
                  <li><a href="#" className="text-muted-foreground hover:text-white">Github</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} TechStar Marketing. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
