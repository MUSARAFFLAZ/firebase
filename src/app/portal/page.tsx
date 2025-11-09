import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Header } from "@/components/landing/Header";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PortalPage() {
  const portalLinks = [
    {
      label: "Go High Level Dashboard",
      href: "https://yourgohighlevellink.com",
    },
    {
      label: "Book a Call",
      href: "https://calendar.google.com",
    },
    {
      label: "Contact Support",
      href: "mailto:hello@techstarmarketing.com",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 flex items-center justify-center">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
            <Card className="max-w-2xl mx-auto bg-secondary/50 border-primary/20">
                <CardHeader className="text-center">
                     <CardTitle className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Client Portal</CardTitle>
                </CardHeader>
                <CardContent className="mt-6 flex flex-col items-center gap-4">
                    {portalLinks.map((link) => (
                        <Button key={link.label} size="lg" className="w-full max-w-md rounded-full text-base py-6" asChild>
                            <Link href={link.href} target="_blank" rel="noopener noreferrer">
                                {link.label}
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    ))}
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
