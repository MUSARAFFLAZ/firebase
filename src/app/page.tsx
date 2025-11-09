import { Header } from '@/components/landing/Header';
import { Hero } from '@/components/landing/Hero';
import { Clients } from '@/components/landing/Clients';
import { ConsultationSection } from '@/components/landing/ConsultationSection';
import { Features } from '@/components/landing/Features';
import { Testimonials } from '@/components/landing/Testimonials';
import { CTA } from '@/components/landing/CTA';
import { Footer } from '@/components/landing/Footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Clients />
        <ConsultationSection />
        <Features />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
