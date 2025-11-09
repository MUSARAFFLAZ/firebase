import { features } from '@/lib/data';
import { ScrollFadeIn } from './ScrollFadeIn';

export function Features() {
  return (
    <section id="features" className="py-16 sm:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <ScrollFadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Comprehensive Digital Marketing Solutions</h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              From web development to SEO, we provide everything you need to establish a powerful online presence and drive growth.
            </p>
          </div>
        </ScrollFadeIn>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {features.map((feature, index) => (
              <ScrollFadeIn key={feature.title} className={`transition-all duration-1000 ease-out delay-${index * 100}`}>
                <div className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-white">
                    <feature.icon className="h-6 w-6 flex-none text-primary" aria-hidden="true" />
                    {feature.title}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-muted-foreground">
                    <p className="flex-auto">{feature.description}</p>
                  </dd>
                </div>
              </ScrollFadeIn>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
