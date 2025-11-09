'use client';

import * as React from 'react';
import Image from 'next/image';
import { testimonials } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">What our clients say</h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            We've helped companies of all sizes to build and scale their engineering teams.
          </p>
        </div>
        <div className="mx-auto mt-16 flow-root sm:mt-20">
          <div className="-m-4">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {testimonials.map((testimonial) => {
                const logo = PlaceHolderImages.find((img) => img.id === testimonial.logoId);
                return (
                  <Card key={testimonial.id} className="bg-secondary border-white/10">
                    <CardContent className="p-8">
                      <blockquote className="text-white">
                        <p>“{testimonial.quote}”</p>
                      </blockquote>
                      <figcaption className="mt-6 flex items-center gap-x-4">
                        {logo?.imageUrl && (
                           <Image
                            className="h-10 w-10 rounded-full bg-gray-50"
                            src={logo.imageUrl}
                            alt={`${testimonial.company} logo`}
                            width={40}
                            height={40}
                            data-ai-hint={logo.imageHint}
                          />
                        )}
                        <div>
                          <div className="font-semibold text-white">{testimonial.name}</div>
                          <div className="text-muted-foreground">{testimonial.title}</div>
                        </div>
                      </figcaption>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
