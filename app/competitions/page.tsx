"use client";

import { useState, useMemo } from "react";
import { CompetitionCard } from "@/components/competition-card";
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
import { competitions } from "@/lib/data";
import type { Category, Format, Level, Region } from "@/lib/types";
import { Search, X } from "lucide-react";

export default function CompetitionsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<Category | "all">("all");
  const [formatFilter, setFormatFilter] = useState<Format | "all">("all");
  const [levelFilter, setLevelFilter] = useState<Level | "all">("all");
  const [regionFilter, setRegionFilter] = useState<Region | "all">("all");
  const [savedCompetitions, setSavedCompetitions] = useState<string[]>([]);

  const filteredCompetitions = useMemo(() => {
    return competitions.filter((comp) => {
      const matchesSearch =
        searchQuery === "" ||
        comp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        comp.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        categoryFilter === "all" || comp.category === categoryFilter;
      const matchesFormat =
        formatFilter === "all" || comp.format === formatFilter;
      const matchesLevel = levelFilter === "all" || comp.level === levelFilter;
      const matchesRegion =
        regionFilter === "all" || comp.region === regionFilter;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesFormat &&
        matchesLevel &&
        matchesRegion
      );
    });
  }, [searchQuery, categoryFilter, formatFilter, levelFilter, regionFilter]);

  const handleSave = (id: string) => {
    setSavedCompetitions((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const clearFilters = () => {
    setSearchQuery("");
    setCategoryFilter("all");
    setFormatFilter("all");
    setLevelFilter("all");
    setRegionFilter("all");
  };

  const hasActiveFilters =
    searchQuery !== "" ||
    categoryFilter !== "all" ||
    formatFilter !== "all" ||
    levelFilter !== "all" ||
    regionFilter !== "all";

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Competitions
          </h1>
          <p className="mt-2 text-muted-foreground">
            Explore academic opportunities across Kazakhstan and beyond.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 rounded-lg border border-border bg-card p-6">
          <div className="flex flex-col gap-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search competitions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Filter Selects */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select
                  value={categoryFilter}
                  onValueChange={(value) =>
                    setCategoryFilter(value as Category | "all")
                  }
                >
                  <SelectTrigger id="category">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="STEM">STEM</SelectItem>
                    <SelectItem value="Business">Business</SelectItem>
                    <SelectItem value="Humanities">Humanities</SelectItem>
                    <SelectItem value="Mixed">Mixed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="format">Format</Label>
                <Select
                  value={formatFilter}
                  onValueChange={(value) =>
                    setFormatFilter(value as Format | "all")
                  }
                >
                  <SelectTrigger id="format">
                    <SelectValue placeholder="All Formats" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Formats</SelectItem>
                    <SelectItem value="Individual">Individual</SelectItem>
                    <SelectItem value="Team">Team</SelectItem>
                    <SelectItem value="Hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="level">Level</Label>
                <Select
                  value={levelFilter}
                  onValueChange={(value) =>
                    setLevelFilter(value as Level | "all")
                  }
                >
                  <SelectTrigger id="level">
                    <SelectValue placeholder="All Levels" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="Beginner">Beginner</SelectItem>
                    <SelectItem value="Intermediate">Intermediate</SelectItem>
                    <SelectItem value="Advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="region">Region</Label>
                <Select
                  value={regionFilter}
                  onValueChange={(value) =>
                    setRegionFilter(value as Region | "all")
                  }
                >
                  <SelectTrigger id="region">
                    <SelectValue placeholder="All Regions" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Regions</SelectItem>
                    <SelectItem value="Kazakhstan">Kazakhstan</SelectItem>
                    <SelectItem value="Global">Global</SelectItem>
                    <SelectItem value="Asia">Asia</SelectItem>
                    <SelectItem value="Online">Online</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  Showing {filteredCompetitions.length} of {competitions.length}{" "}
                  competitions
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="gap-1"
                >
                  <X className="h-4 w-4" />
                  Clear filters
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Results */}
        {filteredCompetitions.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCompetitions.map((competition) => (
              <CompetitionCard
                key={competition.id}
                competition={competition}
                onSave={handleSave}
                isSaved={savedCompetitions.includes(competition.id)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-border bg-card p-12 text-center">
            <h3 className="text-lg font-medium text-foreground">
              No competitions found
            </h3>
            <p className="mt-2 text-muted-foreground">
              Try adjusting your filters or search query.
            </p>
            <Button
              variant="outline"
              onClick={clearFilters}
              className="mt-4 bg-transparent"
            >
              Clear all filters
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}
