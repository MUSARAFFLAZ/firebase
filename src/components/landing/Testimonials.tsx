'use client';

import * as React from 'react';
import Image from 'next/image';
import { testimonials } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollFadeIn } from './ScrollFadeIn';

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-24">
       <div className="container mx-auto px-4">
        <ScrollFadeIn>
            <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">What Our Clients Say</h2>
                <p className="mt-6 text-lg leading-8 text-muted-foreground">
                    Discover how we've helped businesses like yours achieve remarkable results and drive sustainable growth.
                </p>
            </div>
        </ScrollFadeIn>
        <div className="mx-auto mt-16 flow-root sm:mt-20">
          <div className="-m-4">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                 <ScrollFadeIn key={testimonial.id} className={`transition-all duration-1000 ease-out delay-${index * 100}`}>
                    <Card className="bg-secondary border-white/10 h-full">
                        <CardContent className="p-8 flex flex-col h-full">
                        <blockquote className="text-white flex-grow">
                            <p>“{testimonial.quote}”</p>
                        </blockquote>
                        <figcaption className="mt-6 flex items-center gap-x-4">
                            {PlaceHolderImages.find((img) => img.id === testimonial.logoId)?.imageUrl && (
                            <Image
                                className="h-10 w-10 rounded-full bg-gray-50 object-cover"
                                src={PlaceHolderImages.find((img) => img.id === testimonial.logoId)!.imageUrl}
                                alt={`${testimonial.company} logo`}
                                width={40}
                                height={40}
                                data-ai-hint={PlaceHolderImages.find((img) => img.id === testimonial.logoId)!.imageHint}
                            />
                            )}
                            <div>
                            <div className="font-semibold text-white">{testimonial.name}</div>
                            <div className="text-muted-foreground">{testimonial.title}</div>
                            </div>
                        </figcaption>
                        </CardContent>
                    </Card>
                 </ScrollFadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
