'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { personalizeTechStackPresentation, type PersonalizeTechStackOutput } from '@/ai/flows/personalize-tech-stack-presentation';
import { Section, SectionTitle } from "@/components/shared/section-wrapper";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Loader2, Sparkles, Wand2, Code, Database, Cloud, Cog } from 'lucide-react';

const techCategories = [
  { name: 'Frontend', icon: Code, techs: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3'] },
  { name: 'Backend', icon: Database, techs: ['Node.js', 'Express', 'Python', 'Firebase', 'PostgreSQL', 'MongoDB'] },
  { name: 'DevOps & Tools', icon: Cloud, techs: ['Docker', 'Git', 'CI/CD', 'Vercel', 'GCP', 'Webpack'] },
  { name: 'Libraries', icon: Cog, techs: ['Redux', 'Zod', 'Genkit', 'Three.js', 'D3.js', 'Framer Motion']}
];

const formSchema = z.object({
  resumeContent: z.string().min(100, {
    message: "Resume or job description must be at least 100 characters.",
  }),
});

export function TechStackSection() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PersonalizeTechStackOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      resumeContent: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const aiResult = await personalizeTechStackPresentation(values);
      setResult(aiResult);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Failed to generate personalized stack. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Section id="tech-stack" className="bg-background">
      <SectionTitle>My Tech Arsenal</SectionTitle>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {techCategories.map((category) => (
          <Card key={category.name} className="bg-card border-primary/20 hover:border-primary/50 transition-colors duration-300">
            <CardHeader className="flex flex-row items-center gap-4 pb-4">
              <category.icon className="h-8 w-8 text-primary" />
              <CardTitle>{category.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-foreground/80">
                {category.techs.map((tech) => (
                  <li key={tech} className="flex items-center gap-2">
                    <Wand2 className="h-4 w-4 text-accent" />
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="p-6 md:p-8 bg-card border-primary/30">
        <div className="flex items-center gap-4 mb-4">
          <Sparkles className="h-8 w-8 text-primary" />
          <h3 className="text-2xl font-bold">Personalize My Stack</h3>
        </div>
        <p className="mb-6 text-foreground/80">
          Paste a job description or your resume below. Our AI will analyze it and highlight how my skills align with your needs.
        </p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="resumeContent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">Resume Content</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Paste your job description or resume here..."
                      className="min-h-[150px] bg-background"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={loading} size="lg">
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {loading ? 'Analyzing...' : 'Generate Personalized View'}
            </Button>
          </form>
        </Form>
        
        {loading && (
           <div className="mt-8 space-y-4">
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
           </div>
        )}

        {result && (
          <div className="mt-8 p-6 bg-secondary rounded-lg border border-primary/20">
            <h4 className="font-bold text-lg mb-2 text-primary">AI-Powered Stack Analysis:</h4>
            <p className="text-foreground/90 whitespace-pre-wrap">{result.personalizedStack}</p>
          </div>
        )}
      </Card>
    </Section>
  );
}
