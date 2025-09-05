import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Download, ArrowRight, Code2 } from "lucide-react";
import { Section } from "@/components/shared/section-wrapper";
import Link from "next/link";

export function HomeSection() {
  return (
    <Section id="home" className="pt-24 md:pt-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <span className="font-bold text-primary mb-2">JANE DOE - FULL-STACK DEVELOPER</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter mb-4">
            Crafting Digital Experiences
          </h1>
          <p className="max-w-xl text-foreground/80 mb-8 text-lg">
            I'm a passionate developer specializing in modern web technologies. I build beautiful, responsive, and high-performance applications that solve real-world problems.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg">
              <Link href="#contact">
                Get in Touch <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="/resume.pdf" download>
                Download CV <Download className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
        <div className="relative h-80 w-80 md:h-96 md:w-96 mx-auto">
          <Image
            src="https://picsum.photos/400/400"
            alt="Professional photo of Jane Doe"
            width={400}
            height={400}
            data-ai-hint="professional photo"
            className="rounded-full object-cover border-4 border-primary/50 shadow-lg"
            priority
          />
          <div className="absolute -bottom-4 -right-4 bg-accent p-4 rounded-full shadow-lg animate-pulse">
            <Code2 className="h-8 w-8 text-accent-foreground" />
          </div>
        </div>
      </div>
    </Section>
  );
}
