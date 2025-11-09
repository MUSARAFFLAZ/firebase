import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="relative isolate overflow-hidden bg-secondary px-6 py-24 text-center shadow-2xl sm:rounded-3xl sm:px-16">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to scale your team?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
            Book a free consultation to find out how Venator can help you build a world-class engineering team.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground">
              Book a Call <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
          <div className="absolute -top-24 left-1/2 -z-10 h-[50rem] w-[50rem] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]" >
             <svg viewBox="0 0 1024 1024" className="absolute left-1/2 top-1/2 h-[64rem] w-[64rem] -translate-x-1/2">
                <circle cx="512" cy="512" r="512" fill="url(#gradient)" fillOpacity="0.5" />
                <defs>
                    <radialGradient id="gradient">
                        <stop stopColor="#7775D6" />
                        <stop offset="1" stopColor="#E935C1" />
                    </radialGradient>
                </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
