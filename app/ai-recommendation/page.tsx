"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { competitions } from "@/lib/data";
import type { Category, Level, Format, Competition } from "@/lib/types";
import { Sparkles, ArrowRight, RefreshCw, CheckCircle2, AlertTriangle, Info, Lightbulb } from "lucide-react";

interface Recommendation {
  competition: Competition;
  score: number;
  explanation: string;
  advisory: string | null;
}

export default function AIRecommendationPage() {
  const [grade, setGrade] = useState("");
  const [interests, setInterests] = useState<Category[]>([]);
  const [experienceLevel, setExperienceLevel] = useState<Level | "">("");
  const [preferredFormat, setPreferredFormat] = useState<Format | "Both" | "">(
    ""
  );
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const toggleInterest = (category: Category) => {
    setInterests((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const generateAdvisory = (
    comp: Competition,
    userLevel: Level,
    userGrade: number
  ): string | null => {
    const advisories: string[] = [];

    // Difficulty warnings for beginners
    if (userLevel === "Beginner" && comp.level === "Advanced") {
      advisories.push("This competition is quite challenging. Consider gaining more experience with beginner-level competitions first.");
    } else if (userLevel === "Beginner" && comp.level === "Intermediate") {
      advisories.push("This may require some prior experience. Start preparing early if you choose to participate.");
    }

    // Team experience advisory
    if (comp.format === "Team" && userLevel === "Beginner") {
      advisories.push("Team competitions require coordination skills. Consider finding teammates with complementary strengths.");
    }

    // Global competition advisory
    if (comp.region === "Global" && userLevel === "Beginner") {
      advisories.push("Global competitions tend to be highly competitive. It's a great learning experience even if results vary.");
    }

    // Grade-based advisory
    if (userGrade <= 8 && comp.level === "Advanced") {
      advisories.push("This competition is typically for older students. Your dedication is admirable, but set realistic expectations.");
    }

    return advisories.length > 0 ? advisories[0] : null;
  };

  const generateRecommendations = () => {
    setIsLoading(true);
    setHasSubmitted(true);

    // Simulate AI processing
    setTimeout(() => {
      const scored = competitions
        .map((comp) => {
          let score = 50; // Base score

          // Interest match
          if (interests.includes(comp.category)) {
            score += 25;
          }

          // Level match
          if (experienceLevel === comp.level) {
            score += 20;
          } else if (
            (experienceLevel === "Beginner" && comp.level === "Intermediate") ||
            (experienceLevel === "Intermediate" && comp.level === "Advanced")
          ) {
            score += 10;
          }

          // Format match
          if (
            preferredFormat === "Both" ||
            preferredFormat === comp.format ||
            comp.format === "Hybrid"
          ) {
            score += 10;
          }

          // Grade consideration
          const gradeNum = parseInt(grade);
          if (gradeNum <= 9 && comp.level === "Beginner") {
            score += 10;
          } else if (gradeNum >= 10 && comp.level !== "Beginner") {
            score += 10;
          }

          // Add some randomness for variety
          score += Math.floor(Math.random() * 10);

          // Cap at 100
          score = Math.min(score, 98);

          return {
            competition: comp,
            score,
            explanation: generateExplanation(comp, interests, experienceLevel as Level, gradeNum),
            advisory: generateAdvisory(comp, experienceLevel as Level, gradeNum),
          };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, 5);

      setRecommendations(scored);
      setIsLoading(false);
    }, 1500);
  };

  const generateExplanation = (
    comp: Competition,
    userInterests: Category[],
    userLevel: Level,
    userGrade: number
  ): string => {
    const explanations: string[] = [];

    if (userInterests.includes(comp.category)) {
      explanations.push(`This matches your interest in ${comp.category}`);
    }

    if (userLevel === comp.level) {
      explanations.push(
        `The ${comp.level.toLowerCase()} level is perfect for your experience`
      );
    } else if (comp.level === "Beginner") {
      explanations.push("A great starting point to build confidence");
    } else if (comp.level === "Advanced") {
      explanations.push("A challenging opportunity to push your limits");
    }

    if (comp.format === "Team") {
      explanations.push("Team format helps develop collaboration skills");
    } else if (comp.format === "Individual") {
      explanations.push("Individual format lets you showcase your abilities");
    }

    if (comp.region === "Kazakhstan") {
      explanations.push("Local competition with easier logistics");
    } else if (comp.region === "Online") {
      explanations.push("Online format makes it accessible from anywhere");
    } else if (comp.region === "Global") {
      explanations.push("International exposure and recognition");
    }

    if (userGrade >= 10 && comp.level !== "Beginner") {
      explanations.push("Suitable for senior students like you");
    }

    return explanations.slice(0, 2).join(". ") + ".";
  };

  const isFormValid =
    grade !== "" &&
    interests.length > 0 &&
    experienceLevel !== "" &&
    preferredFormat !== "";

  const resetForm = () => {
    setGrade("");
    setInterests([]);
    setExperienceLevel("");
    setPreferredFormat("");
    setRecommendations([]);
    setHasSubmitted(false);
  };

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
        {/* Page Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <Sparkles className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            AI Recommendation
          </h1>
          <p className="mt-2 text-muted-foreground">
            Tell us about yourself, and we will find the best competitions for
            you.
          </p>
        </div>

        {!hasSubmitted || recommendations.length === 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>Your Profile</CardTitle>
              <CardDescription>
                Help us understand your background and preferences to provide
                personalized recommendations.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  generateRecommendations();
                }}
                className="space-y-6"
              >
                {/* Grade */}
                <div className="space-y-2">
                  <Label htmlFor="grade">Grade (7-12)</Label>
                  <Input
                    id="grade"
                    type="number"
                    min="7"
                    max="12"
                    placeholder="Enter your grade"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                  />
                </div>

                {/* Interests */}
                <div className="space-y-3">
                  <Label>Interests (select all that apply)</Label>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {(["STEM", "Business", "Humanities", "Mixed"] as Category[]).map(
                      (category) => (
                        <label
                          key={category}
                          className={`flex cursor-pointer items-center gap-2 rounded-lg border p-3 transition-colors ${
                            interests.includes(category)
                              ? "border-accent bg-accent/10"
                              : "border-border hover:border-accent/50"
                          }`}
                        >
                          <Checkbox
                            checked={interests.includes(category)}
                            onCheckedChange={() => toggleInterest(category)}
                          />
                          <span className="text-sm font-medium">
                            {category}
                          </span>
                        </label>
                      )
                    )}
                  </div>
                </div>

                {/* Experience Level */}
                <div className="space-y-2">
                  <Label htmlFor="experience">Experience Level</Label>
                  <Select
                    value={experienceLevel}
                    onValueChange={(value) =>
                      setExperienceLevel(value as Level)
                    }
                  >
                    <SelectTrigger id="experience">
                      <SelectValue placeholder="Select your experience level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Beginner">
                        Beginner - New to competitions
                      </SelectItem>
                      <SelectItem value="Intermediate">
                        Intermediate - Some competition experience
                      </SelectItem>
                      <SelectItem value="Advanced">
                        Advanced - Experienced competitor
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Preferred Format */}
                <div className="space-y-2">
                  <Label htmlFor="format">Preferred Format</Label>
                  <Select
                    value={preferredFormat}
                    onValueChange={(value) =>
                      setPreferredFormat(value as Format | "Both")
                    }
                  >
                    <SelectTrigger id="format">
                      <SelectValue placeholder="Select your preferred format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Individual">
                        Individual - Compete on your own
                      </SelectItem>
                      <SelectItem value="Team">
                        Team - Collaborate with others
                      </SelectItem>
                      <SelectItem value="Both">
                        Both - Open to either format
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  type="submit"
                  className="w-full gap-2"
                  size="lg"
                  disabled={!isFormValid || isLoading}
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      Analyzing your profile...
                    </>
                  ) : (
                    <>
                      Get Recommendations
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {/* Results Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-foreground">
                  Your Top 5 Recommendations
                </h2>
                <p className="text-sm text-muted-foreground">
                  Based on your profile, here are the competitions we think
                  are best for you.
                </p>
              </div>
              <Button variant="outline" onClick={resetForm} className="gap-2 bg-transparent">
                <RefreshCw className="h-4 w-4" />
                Start Over
              </Button>
            </div>

            {/* Helpful Note */}
            <Alert className="border-accent/30 bg-accent/5">
              <Lightbulb className="h-4 w-4 text-accent" />
              <AlertDescription className="text-foreground">
                Remember: Every expert was once a beginner. Choose competitions that challenge you, but also ones where you can learn and grow. It's okay to start small!
              </AlertDescription>
            </Alert>

            {/* Recommendations */}
            <div className="space-y-4">
              {recommendations.map((rec, index) => (
                <Card key={rec.competition.id} className="overflow-hidden">
                  <div className="flex">
                    <div className="flex w-16 shrink-0 items-center justify-center bg-secondary text-2xl font-semibold text-muted-foreground">
                      {index + 1}
                    </div>
                    <div className="flex-1 p-6">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="space-y-1">
                          <h3 className="text-lg font-semibold text-foreground">
                            {rec.competition.name}
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            <Badge variant="outline">
                              {rec.competition.category}
                            </Badge>
                            <Badge variant="outline">
                              {rec.competition.level}
                            </Badge>
                            <Badge variant="outline">
                              {rec.competition.format}
                            </Badge>
                            <Badge variant="outline">
                              {rec.competition.region}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">
                              Match
                            </span>
                            <span className="text-2xl font-semibold text-accent">
                              {rec.score}%
                            </span>
                          </div>
                          <Progress
                            value={rec.score}
                            className="mt-2 h-2 w-24"
                          />
                        </div>
                      </div>
                      <p className="mt-4 text-sm text-muted-foreground">
                        {rec.competition.description}
                      </p>
                      <div className="mt-4 flex items-start gap-2 rounded-lg bg-secondary/50 p-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <p className="text-sm text-foreground">
                          {rec.explanation}
                        </p>
                      </div>
                      
                      {/* Advisory Note */}
                      {rec.advisory && (
                        <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3">
                          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                          <p className="text-sm text-amber-800">
                            {rec.advisory}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
