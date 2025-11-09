import { Button } from "@/components/ui/button";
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
    <div className="flex min-h-screen flex-col bg-[#050505]">
      <Header />
      <main className="flex-1 flex items-center justify-center">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
                 <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">Client Portal</h1>
                 <p className="mt-6 text-lg text-muted-foreground">Quick access to your resources.</p>
            </div>
            <div className="mt-16 flex flex-col items-center gap-6">
                {portalLinks.map((link) => (
                    <Button key={link.label} size="lg" className="w-full max-w-md rounded-full text-lg py-8" asChild>
                        <Link href={link.href} target="_blank" rel="noopener noreferrer">
                            {link.label}
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </Button>
                ))}
            </div>
        </div>
      </main>
    </div>
  );
}
