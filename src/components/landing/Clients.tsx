import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ScrollFadeIn } from './ScrollFadeIn';

export function Clients() {
  const clientLogos = [
    { id: 'logo-quantum-inc', alt: 'Quantum Inc logo' },
    { id: 'logo-stellar-solutions', alt: 'Stellar Solutions logo' },
    { id: 'logo-apex-dynamics', alt: 'Apex Dynamics logo' },
    { id: 'logo-innovate-inc', alt: 'Innovate Inc logo' },
    { id: 'logo-future-systems', alt: 'Future Systems logo' },
  ];

  return (
    <ScrollFadeIn>
      <div className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-lg font-semibold leading-8 text-muted-foreground">
            Powering the world’s most innovative businesses
          </h2>
          <div className="mt-10 grid grid-cols-2 items-center gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {clientLogos.map((logoInfo) => {
              const logoImage = PlaceHolderImages.find(img => img.id === logoInfo.id);
              if (!logoImage?.imageUrl) return null;
              return (
                <div key={logoInfo.id} className="flex justify-center">
                  <Image
                    className="col-span-1 max-h-12 w-full object-contain"
                    src={logoImage.imageUrl}
                    alt={logoInfo.alt}
                    width={158}
                    height={48}
                    data-ai-hint={logoImage.imageHint}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </ScrollFadeIn>
  );
}
