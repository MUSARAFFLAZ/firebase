import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function HeroSection() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');

  return (
    <section className="relative h-[80vh] min-h-[500px] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent" />
      <div className="relative z-10 flex h-full items-center">
        <div className="container mx-auto max-w-4xl space-y-6 text-center md:text-left">
          <h1 className="font-headline text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Scalable Cloud Infrastructure for the Modern Enterprise
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl">
            Power your business with secure, reliable, and high-performance cloud solutions designed to meet the demands
            of enterprise-scale applications.
          </p>
          <div className="flex justify-center gap-4 md:justify-start">
            <Button size="lg" asChild>
              <Link href="#consultation">Request a Consultation</Link>
            </Button>
            <Button size="lg" variant="outline">
              Explore Products
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
