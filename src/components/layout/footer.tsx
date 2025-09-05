import { Code2, Github, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full border-t bg-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
            <Code2 className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold">DevCard</span>
        </div>
        <p className="text-sm text-foreground/60 order-last sm:order-none">
          © {new Date().getFullYear()} DevCard. All rights reserved.
        </p>
        <div className="flex items-center space-x-4">
          <Link href="#" aria-label="Twitter">
            <Twitter className="h-6 w-6 text-foreground/80 hover:text-accent transition-colors" />
          </Link>
          <Link href="#" aria-label="GitHub">
            <Github className="h-6 w-6 text-foreground/80 hover:text-accent transition-colors" />
          </Link>
          <Link href="#" aria-label="LinkedIn">
            <Linkedin className="h-6 w-6 text-foreground/80 hover:text-accent transition-colors" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
