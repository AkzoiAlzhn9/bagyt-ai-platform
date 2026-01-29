import React from "react"
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Compass, Users, Sparkles, Target } from "lucide-react";

export default function HomePage() {
  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-24 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-sm font-medium text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              AI-Powered Academic Guidance
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
              Find the right academic opportunities for your level and
              interests
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-pretty">
              Bagyt AI helps students across Kazakhstan discover competitions,
              olympiads, and hackathons tailored to their skills. Get
              personalized recommendations and clear guidance to reach your
              potential.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="gap-2">
                <Link href="/competitions">
                  Find Competitions
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/ai-recommendation">Get AI Recommendation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-24 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              Your personal academic advisor
            </h2>
            <p className="mt-4 text-muted-foreground">
              Instead of relying on connections or luck, get fair access to
              opportunities matched to your abilities.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            <FeatureCard
              icon={<Compass className="h-6 w-6" />}
              title="Fair Access"
              description="Every student deserves equal access to academic opportunities, regardless of location or school resources."
            />
            <FeatureCard
              icon={<Sparkles className="h-6 w-6" />}
              title="AI-Powered"
              description="Our AI analyzes your profile to recommend competitions that match your experience level and interests."
            />
            <FeatureCard
              icon={<Target className="h-6 w-6" />}
              title="Personalized"
              description="Receive recommendations based on your grade, interests, and preferred competition format."
            />
            <FeatureCard
              icon={<Users className="h-6 w-6" />}
              title="Community"
              description="Connect with opportunities across Kazakhstan, Asia, and the world through our comprehensive database."
            />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-24 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              How it works
            </h2>
            <p className="mt-4 text-muted-foreground">
              Three simple steps to find your next academic challenge.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            <StepCard
              number="1"
              title="Tell us about yourself"
              description="Share your grade, interests, experience level, and whether you prefer individual or team competitions."
            />
            <StepCard
              number="2"
              title="Get recommendations"
              description="Our AI analyzes your profile and matches you with the most suitable competitions from our database."
            />
            <StepCard
              number="3"
              title="Start competing"
              description="Save opportunities to your dashboard, track deadlines, and begin your journey to academic excellence."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-24 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              Ready to find your direction?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Join students across Kazakhstan who are discovering opportunities
              matched to their potential.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" className="gap-2">
                <Link href="/ai-recommendation">
                  Get Your Recommendations
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-background p-6">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-foreground">
        {icon}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

function StepCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-background p-6">
      <span className="text-5xl font-semibold text-muted-foreground/30">
        {number}
      </span>
      <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
