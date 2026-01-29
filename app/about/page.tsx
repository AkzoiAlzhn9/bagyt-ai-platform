import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ArrowRight,
  MapPin,
  GraduationCap,
  Lightbulb,
  Heart,
  Scale,
  Target,
} from "lucide-react";

export default function AboutPage() {
  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-4xl px-4 py-16 lg:px-8 lg:py-24">
          <div className="text-center">
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl text-balance">
              About Bagyt AI
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
              {"\"Bagyt\" means direction in Kazakh. We give students the right "}
              direction to academic opportunities, ensuring fair access for
              everyone regardless of their background.
            </p>
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="bg-card">
        <div className="mx-auto max-w-4xl px-4 py-16 lg:px-8">
          <h2 className="text-2xl font-semibold text-foreground">
            The Challenge
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-foreground">
                  <MapPin className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg">Geographic Inequality</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  Students in rural areas and smaller cities often miss out on
                  competitions simply because information does not reach them.
                  While urban students benefit from well-connected schools and
                  networks, others are left behind.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-foreground">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg">Resource Disparity</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  Not every school has teachers who know about the latest
                  opportunities. Students from under-resourced schools lack
                  the guidance that their peers in well-funded institutions
                  receive.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-foreground">
                  <Lightbulb className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg">
                  Information Fragmentation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  Competition information is scattered across social media,
                  official websites, and word-of-mouth. Static lists quickly
                  become outdated, and students struggle to find what is
                  relevant to them.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-foreground">
                  <Target className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg">Mismatch Problem</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  Even when students find competitions, they often do not know
                  which ones match their skill level. Beginners may feel
                  intimidated by advanced competitions, while experienced
                  students miss opportunities to grow.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Solution Section */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-4xl px-4 py-16 lg:px-8">
          <h2 className="text-2xl font-semibold text-foreground">
            Our Solution
          </h2>
          <p className="mt-4 text-muted-foreground">
            Bagyt AI uses artificial intelligence to bridge the gap between
            students and opportunities. Here is how we make a difference:
          </p>

          <div className="mt-8 space-y-6">
            <div className="flex gap-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground text-sm font-semibold">
                1
              </div>
              <div>
                <h3 className="font-semibold text-foreground">
                  Comprehensive Database
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  We aggregate competitions from across Kazakhstan, Asia, and
                  the world in one place. Teachers, organizers, and students
                  can submit new events, keeping the database current and
                  comprehensive.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground text-sm font-semibold">
                2
              </div>
              <div>
                <h3 className="font-semibold text-foreground">
                  Personalized AI Recommendations
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Our AI analyzes your grade, interests, experience level, and
                  preferences to recommend competitions that are right for
                  you. No more guessing whether a competition is too easy or
                  too advanced.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground text-sm font-semibold">
                3
              </div>
              <div>
                <h3 className="font-semibold text-foreground">
                  Clear Guidance
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Each recommendation comes with an explanation of why it
                  suits you. We help you understand the path ahead and build
                  confidence in your choices.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground text-sm font-semibold">
                4
              </div>
              <div>
                <h3 className="font-semibold text-foreground">
                  Progress Tracking
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Your personal dashboard helps you save interesting
                  competitions, track your participation history, and measure
                  your growth over time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-4xl px-4 py-16 lg:px-8">
          <h2 className="text-2xl font-semibold text-foreground">
            Our Values
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-foreground">
                <Scale className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-semibold text-foreground">Fairness</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Every student deserves equal access to opportunities,
                regardless of where they live or what school they attend.
              </p>
            </div>

            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-foreground">
                <Heart className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-semibold text-foreground">
                Encouragement
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                We believe in building confidence, not creating barriers. Our
                tone is supportive, helpful, and never elitist.
              </p>
            </div>

            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-foreground">
                <Lightbulb className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-semibold text-foreground">
                Accessibility
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Information should be clear, easy to find, and available to
                everyone. We remove barriers, not create them.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-4xl px-4 py-16 lg:px-8">
          <div className="rounded-lg bg-secondary p-8 text-center md:p-12">
            <h2 className="text-2xl font-semibold text-foreground">
              Ready to find your direction?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
              Join students across Kazakhstan who are discovering academic
              opportunities matched to their potential.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="gap-2">
                <Link href="/ai-recommendation">
                  Get Your Recommendations
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-transparent">
                <Link href="/competitions">Browse All Competitions</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
