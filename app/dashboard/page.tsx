"use client";

import React from "react";
import { useState } from "react";
import Link from "next/link";
import { CompetitionCard } from "@/components/competition-card";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { competitions } from "@/lib/data";
import {
  Bookmark,
  Sparkles,
  History,
  Trophy,
  ArrowRight,
  User,
  Calendar,
  Award,
} from "lucide-react";

// Mock data for dashboard - in a real app, this would come from a database
const mockSavedIds = ["1", "6", "10"];
const mockRecommendedIds = ["3", "5", "7", "9"];
const mockParticipatedIds = ["4", "8"];
const mockViewedIds = ["1", "2", "3", "4", "5", "6"];

// Mock past projects
const mockPastProjects = [
  {
    id: "p1",
    competitionId: "4",
    name: "National Debate Championship",
    date: "November 2024",
    result: "Regional Finalist",
    notes: "Great experience with public speaking",
  },
  {
    id: "p2",
    competitionId: "8",
    name: "Coding Bootcamp Challenge",
    date: "September 2024",
    result: "Certificate of Completion",
    notes: "Learned React and Node.js basics",
  },
];

// Mock recommendation history
const mockRecommendationHistory = [
  {
    id: "r1",
    date: "January 15, 2025",
    profile: { grade: "10", interests: ["STEM", "Business"], level: "Intermediate" },
    topMatch: "Physics Olympiad",
    totalRecommended: 5,
  },
  {
    id: "r2",
    date: "December 28, 2024",
    profile: { grade: "10", interests: ["STEM"], level: "Beginner" },
    topMatch: "Math Competition",
    totalRecommended: 5,
  },
];

export default function DashboardPage() {
  const [savedCompetitions, setSavedCompetitions] = useState<string[]>(mockSavedIds);

  const saved = competitions.filter((c) => savedCompetitions.includes(c.id));
  const recommended = competitions.filter((c) => mockRecommendedIds.includes(c.id));
  const participated = competitions.filter((c) => mockParticipatedIds.includes(c.id));
  const viewed = competitions.filter((c) => mockViewedIds.includes(c.id));

  const handleSave = (id: string) => {
    setSavedCompetitions((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        {/* Page Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Dashboard
            </h1>
            <p className="mt-1 text-muted-foreground">
              Track your academic journey and saved opportunities.
            </p>
          </div>
          <Button asChild className="gap-2">
            <Link href="/ai-recommendation">
              <Sparkles className="h-4 w-4" />
              Get New Recommendations
            </Link>
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard
            icon={<Bookmark className="h-5 w-5" />}
            label="Saved"
            value={saved.length}
          />
          <StatCard
            icon={<Sparkles className="h-5 w-5" />}
            label="Recommended"
            value={recommended.length}
          />
          <StatCard
            icon={<Trophy className="h-5 w-5" />}
            label="Participated"
            value={mockPastProjects.length}
          />
          <StatCard
            icon={<History className="h-5 w-5" />}
            label="Viewed"
            value={viewed.length}
          />
        </div>

        {/* Main Content */}
        <Tabs defaultValue="saved" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="saved" className="gap-2">
              <Bookmark className="h-4 w-4 hidden sm:block" />
              Saved
            </TabsTrigger>
            <TabsTrigger value="recommended" className="gap-2">
              <Sparkles className="h-4 w-4 hidden sm:block" />
              For You
            </TabsTrigger>
            <TabsTrigger value="participated" className="gap-2">
              <Trophy className="h-4 w-4 hidden sm:block" />
              Past
            </TabsTrigger>
            <TabsTrigger value="ai-history" className="gap-2">
              <Award className="h-4 w-4 hidden sm:block" />
              AI History
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2">
              <History className="h-4 w-4 hidden sm:block" />
              Viewed
            </TabsTrigger>
          </TabsList>

          {/* Saved Competitions */}
          <TabsContent value="saved">
            {saved.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {saved.map((competition) => (
                  <CompetitionCard
                    key={competition.id}
                    competition={competition}
                    onSave={handleSave}
                    isSaved={true}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={<Bookmark className="h-8 w-8" />}
                title="No saved competitions"
                description="Browse competitions and save the ones you're interested in."
                actionLabel="Browse Competitions"
                actionHref="/competitions"
              />
            )}
          </TabsContent>

          {/* AI Recommendations */}
          <TabsContent value="recommended">
            {recommended.length > 0 ? (
              <div className="space-y-6">
                <Card className="bg-accent/10 border-accent/20">
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">
                        These competitions are recommended based on your
                        profile.
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Update your preferences to get better matches.
                      </p>
                    </div>
                    <Button variant="outline" size="sm" asChild className="bg-transparent">
                      <Link href="/ai-recommendation">Update Profile</Link>
                    </Button>
                  </CardContent>
                </Card>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {recommended.map((competition) => (
                    <CompetitionCard
                      key={competition.id}
                      competition={competition}
                      onSave={handleSave}
                      isSaved={savedCompetitions.includes(competition.id)}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <EmptyState
                icon={<Sparkles className="h-8 w-8" />}
                title="No recommendations yet"
                description="Complete your profile to get personalized recommendations."
                actionLabel="Get Recommendations"
                actionHref="/ai-recommendation"
              />
            )}
          </TabsContent>

          {/* Past Participation / Projects */}
          <TabsContent value="participated">
            {mockPastProjects.length > 0 ? (
              <div className="space-y-6">
                <Card className="bg-secondary/30">
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-foreground">
                      <Trophy className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">
                        Your Competition History
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Track your past projects and achievements.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <div className="space-y-4">
                  {mockPastProjects.map((project) => {
                    const comp = competitions.find((c) => c.id === project.competitionId);
                    return (
                      <Card key={project.id} className="overflow-hidden">
                        <CardContent className="p-0">
                          <div className="flex flex-col sm:flex-row">
                            <div className="flex items-center justify-center bg-secondary p-4 sm:w-32">
                              <div className="text-center">
                                <Calendar className="mx-auto h-6 w-6 text-muted-foreground" />
                                <p className="mt-1 text-xs text-muted-foreground">{project.date}</p>
                              </div>
                            </div>
                            <div className="flex-1 p-4">
                              <div className="flex flex-wrap items-start justify-between gap-2">
                                <div>
                                  <h3 className="font-semibold text-foreground">{project.name}</h3>
                                  {comp && (
                                    <div className="mt-1 flex flex-wrap gap-2">
                                      <Badge variant="outline">{comp.category}</Badge>
                                      <Badge variant="outline">{comp.level}</Badge>
                                    </div>
                                  )}
                                </div>
                                <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                                  {project.result}
                                </Badge>
                              </div>
                              {project.notes && (
                                <p className="mt-3 text-sm text-muted-foreground">
                                  {project.notes}
                                </p>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ) : (
              <EmptyState
                icon={<Trophy className="h-8 w-8" />}
                title="No competitions yet"
                description="Start participating in competitions to build your track record."
                actionLabel="Find Competitions"
                actionHref="/competitions"
              />
            )}
          </TabsContent>

          {/* AI Recommendation History */}
          <TabsContent value="ai-history">
            {mockRecommendationHistory.length > 0 ? (
              <div className="space-y-6">
                <Card className="bg-secondary/30">
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
                      <Award className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">
                        Your AI Recommendation History
                      </p>
                      <p className="text-sm text-muted-foreground">
                        See how your preferences and recommendations have evolved.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <div className="space-y-4">
                  {mockRecommendationHistory.map((rec) => (
                    <Card key={rec.id}>
                      <CardContent className="p-4">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">{rec.date}</p>
                            <p className="mt-1 font-medium text-foreground">
                              Top Match: {rec.topMatch}
                            </p>
                            <div className="mt-2 flex flex-wrap gap-2">
                              <Badge variant="outline">Grade {rec.profile.grade}</Badge>
                              {rec.profile.interests.map((interest) => (
                                <Badge key={interest} variant="outline">{interest}</Badge>
                              ))}
                              <Badge variant="outline">{rec.profile.level}</Badge>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-semibold text-accent">{rec.totalRecommended}</p>
                            <p className="text-xs text-muted-foreground">recommendations</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : (
              <EmptyState
                icon={<Award className="h-8 w-8" />}
                title="No recommendation history"
                description="Get AI recommendations to see your history here."
                actionLabel="Get Recommendations"
                actionHref="/ai-recommendation"
              />
            )}
          </TabsContent>

          {/* Recently Viewed */}
          <TabsContent value="history">
            {viewed.length > 0 ? (
              <div className="space-y-4">
                {viewed.map((competition) => (
                  <Card
                    key={competition.id}
                    className="transition-shadow hover:shadow-md"
                  >
                    <CardContent className="flex items-center gap-4 p-4">
                      <div className="flex-1">
                        <h3 className="font-medium text-foreground">
                          {competition.name}
                        </h3>
                        <div className="mt-1 flex flex-wrap gap-2">
                          <Badge variant="outline">{competition.category}</Badge>
                          <Badge variant="outline">{competition.level}</Badge>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleSave(competition.id)}
                      >
                        <Bookmark
                          className={`h-4 w-4 ${
                            savedCompetitions.includes(competition.id)
                              ? "fill-current"
                              : ""
                          }`}
                        />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={<History className="h-8 w-8" />}
                title="No viewing history"
                description="Competitions you view will appear here."
                actionLabel="Start Exploring"
                actionHref="/competitions"
              />
            )}
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-foreground">
          {icon}
        </div>
        <div>
          <p className="text-2xl font-semibold text-foreground">{value}</p>
          <p className="text-sm text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  actionHref,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
}) {
  return (
    <Card className="text-center">
      <CardContent className="py-12">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-muted-foreground">
          {icon}
        </div>
        <h3 className="text-lg font-medium text-foreground">{title}</h3>
        <p className="mt-2 text-muted-foreground">{description}</p>
        <Button asChild className="mt-6 gap-2">
          <Link href={actionHref}>
            {actionLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
