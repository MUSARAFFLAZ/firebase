import { Header } from '@/components/landing/Header';
import { HeroSection } from '@/components/landing/HeroSection';
import { ProductsSection } from '@/components/landing/ProductsSection';
import { TestimonialsSection } from '@/components/landing/TestimonialsSection';
import { ConsultationSection } from '@/components/landing/ConsultationSection';
import { Footer } from '@/components/landing/Footer';
import { ScrollFadeIn } from '@/components/landing/ScrollFadeIn';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ScrollFadeIn>
          <ProductsSection />
        </ScrollFadeIn>
        <ScrollFadeIn>
          <TestimonialsSection />
        </ScrollFadeIn>
        <ScrollFadeIn>
          <ConsultationSection />
        </ScrollFadeIn>
      </main>
      <Footer />
    </div>
  );
}
