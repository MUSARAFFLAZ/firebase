import { Header } from '@/components/landing/Header';
import { Hero } from '@/components/landing/Hero';
import { Clients } from '@/components/landing/Clients';
import { CTA } from '@/components/landing/CTA';
import { Footer } from '@/components/landing/Footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Clients />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
