'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useScrollSpy } from '@/hooks/use-scroll-spy';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Code2, Menu } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'tech-stack', label: 'Tech Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeId = useScrollSpy(
    navItems.map((item) => `#${item.id}`),
    { rootMargin: '-50% 0px -50% 0px' }
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const NavLinks = ({ onClick }: { onClick?: () => void }) => (
    <>
      {navItems.map((item) => (
        <Link
          key={item.id}
          href={`#${item.id}`}
          onClick={onClick}
          className={cn(
            'px-3 py-2 rounded-md text-sm font-medium transition-colors',
            activeId === item.id
              ? 'text-accent'
              : 'text-foreground/80 hover:text-foreground'
          )}
        >
          {item.label}
        </Link>
      ))}
    </>
  );

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'bg-background/80 backdrop-blur-sm border-b' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="#home" className="flex items-center gap-2 text-lg font-bold">
            <Code2 className="h-6 w-6 text-primary" />
            <span>DevCard</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-4">
            <NavLinks />
          </nav>
          <div className="md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[240px] bg-background">
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between p-4 border-b">
                    <Link href="#home" className="flex items-center gap-2 text-lg font-bold" onClick={() => setMobileMenuOpen(false)}>
                      <Code2 className="h-6 w-6 text-primary" />
                      <span>DevCard</span>
                    </Link>
                  </div>
                  <nav className="flex flex-col space-y-2 p-4">
                    <NavLinks onClick={() => setMobileMenuOpen(false)} />
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
