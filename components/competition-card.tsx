"use client";

import type { Competition } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Bookmark, Calendar, Globe, Users } from "lucide-react";

interface CompetitionCardProps {
  competition: Competition;
  onSave?: (id: string) => void;
  isSaved?: boolean;
}

export function CompetitionCard({
  competition,
  onSave,
  isSaved = false,
}: CompetitionCardProps) {
  const levelColors = {
    Beginner: "bg-green-100 text-green-800 border-green-200",
    Intermediate: "bg-amber-100 text-amber-800 border-amber-200",
    Advanced: "bg-red-100 text-red-800 border-red-200",
  };

  const categoryColors = {
    STEM: "bg-blue-100 text-blue-800 border-blue-200",
    Business: "bg-purple-100 text-purple-800 border-purple-200",
    Humanities: "bg-pink-100 text-pink-800 border-pink-200",
    Mixed: "bg-cyan-100 text-cyan-800 border-cyan-200",
  };

  return (
    <Card className="flex h-full flex-col transition-shadow hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg leading-tight">
            {competition.name}
          </CardTitle>
          {onSave && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 shrink-0"
              onClick={() => onSave(competition.id)}
            >
              <Bookmark
                className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`}
              />
            </Button>
          )}
        </div>
        <div className="flex flex-wrap gap-2 pt-2">
          <Badge
            variant="outline"
            className={categoryColors[competition.category]}
          >
            {competition.category}
          </Badge>
          <Badge
            variant="outline"
            className={levelColors[competition.level]}
          >
            {competition.level}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex-1 pb-3">
        <CardDescription className="line-clamp-3 text-sm leading-relaxed">
          {competition.description}
        </CardDescription>
      </CardContent>

      <CardFooter className="flex flex-col gap-3 border-t border-border pt-4">
        <div className="flex w-full flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            {competition.format}
          </span>
          <span className="flex items-center gap-1">
            <Globe className="h-3.5 w-3.5" />
            {competition.region}
          </span>
          {competition.deadline && (
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {competition.deadline}
            </span>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
