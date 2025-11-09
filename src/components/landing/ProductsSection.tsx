import { products } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';

export function ProductsSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto">
        <div className="mb-12 max-w-2xl text-center mx-auto">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Our Top Cloud Products
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Built for enterprise-grade performance, security, and scalability.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Card key={product.name} className="flex flex-col overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105">
              <CardHeader className="bg-secondary/30">
                <div className="flex items-center gap-4">
                  <div className="rounded-full bg-primary/10 p-3">
                    <product.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="font-headline text-xl">{product.name}</CardTitle>
                </div>
                <CardDescription className="pt-2">{product.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 space-y-4 pt-6">
                <p className="font-semibold">Key features:</p>
                <ul className="space-y-3">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="flex-col items-start gap-4 bg-secondary/30 pt-6">
                <div>
                  <p className="text-3xl font-bold">{product.price}</p>
                  <p className="text-sm text-muted-foreground">{product.priceDetail}</p>
                </div>
                <Button variant="outline" className="w-full">
                  Learn More
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
