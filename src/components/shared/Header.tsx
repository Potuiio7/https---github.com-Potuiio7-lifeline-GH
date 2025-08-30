"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Menu, Siren, X } from 'lucide-react';
import { usePathname } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const navLinks = [
  { href: '/dashboard/alerts', label: 'Alerts' },
  { href: '/dashboard/report-and-track', label: 'Report & Track' },
  { href: '/dashboard/directory', label: 'Directory' },
  { href: '/dashboard/safety-tips', label: 'Safety Tips' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const isDashboard = pathname.startsWith('/dashboard');

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href={isDashboard ? "/dashboard" : "/"} className="flex items-center gap-2 font-bold text-lg">
          <Siren className="h-7 w-7 text-primary" />
          <span className="font-headline">LifeLine GH</span>
        </Link>
        {isDashboard && (
          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
             <Button asChild variant="ghost">
              <Link href="/">Logout</Link>
            </Button>
          </nav>
        )}
        {!isDashboard && (
          <nav className="hidden items-center gap-6 md:flex">
             <Button asChild variant="ghost">
              <Link href="/">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
          </nav>
        )}
        <div className="md:hidden">
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-xs bg-card">
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between border-b pb-4">
                  <Link href={isDashboard ? "/dashboard" : "/"} className="flex items-center gap-2 font-bold text-lg" onClick={() => setIsMenuOpen(false)}>
                    <Siren className="h-7 w-7 text-primary" />
                    <span className="font-headline">LifeLine GH</span>
                  </Link>
                </div>
                {isDashboard && (
                  <>
                    <nav className="mt-6 flex flex-1 flex-col gap-4">
                      {navLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="rounded-md px-3 py-2 text-lg font-medium text-muted-foreground hover:bg-muted"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </nav>
                    <div className="mt-auto flex flex-col gap-2 border-t pt-4">
                       <Button asChild variant="ghost">
                        <Link href="/" onClick={() => setIsMenuOpen(false)}>Logout</Link>
                      </Button>
                    </div>
                  </>
                )}
                {!isDashboard && (
                  <div className="mt-auto flex flex-col gap-2 pt-4">
                    <Button asChild variant="ghost">
                      <Link href="/" onClick={() => setIsMenuOpen(false)}>Login</Link>
                    </Button>
                    <Button asChild>
                      <Link href="/signup" onClick={() => setIsMenuOpen(false)}>Sign Up</Link>
                    </Button>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
