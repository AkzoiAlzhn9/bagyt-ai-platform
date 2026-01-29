"use client";

import React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type { Category, Format, Level, Region } from "@/lib/types";
import { PlusCircle, CheckCircle2, Shield, Info } from "lucide-react";

type OrganizerRole = "teacher" | "university" | "ngo" | "company" | "student" | "other";

interface FormData {
  name: string;
  category: Category | "";
  format: Format | "";
  level: Level | "";
  region: Region | "";
  description: string;
  link: string;
  deadline: string;
  organizerName: string;
  organizerRole: OrganizerRole | "";
  officialWebsite: string;
  contactEmail: string;
  targetAudience: string;
}

export default function AddEventPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    category: "",
    format: "",
    level: "",
    region: "",
    description: "",
    link: "",
    deadline: "",
    organizerName: "",
    organizerRole: "",
    officialWebsite: "",
    contactEmail: "",
    targetAudience: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const validateForm = () => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Competition name is required";
    }
    if (!formData.category) {
      newErrors.category = "Please select a category";
    }
    if (!formData.format) {
      newErrors.format = "Please select a format";
    }
    if (!formData.level) {
      newErrors.level = "Please select a level";
    }
    if (!formData.region) {
      newErrors.region = "Please select a region";
    }
    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    } else if (formData.description.length < 20) {
      newErrors.description = "Description should be at least 20 characters";
    }
    if (!formData.organizerName.trim()) {
      newErrors.organizerName = "Organizer name is required";
    }
    if (!formData.organizerRole) {
      newErrors.organizerRole = "Please select organizer role";
    }
    if (!formData.officialWebsite.trim()) {
      newErrors.officialWebsite = "Official website or social media link is required";
    } else if (!isValidUrl(formData.officialWebsite)) {
      newErrors.officialWebsite = "Please enter a valid URL";
    }
    if (!formData.contactEmail.trim()) {
      newErrors.contactEmail = "Contact email is required";
    } else if (!isValidEmail(formData.contactEmail)) {
      newErrors.contactEmail = "Please enter a valid email address";
    }
    if (!formData.deadline.trim()) {
      newErrors.deadline = "Deadline is required";
    }
    if (!formData.targetAudience.trim()) {
      newErrors.targetAudience = "Target audience is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValidUrl = (url: string) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitted(true);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      category: "",
      format: "",
      level: "",
      region: "",
      description: "",
      link: "",
      deadline: "",
      organizerName: "",
      organizerRole: "",
      officialWebsite: "",
      contactEmail: "",
      targetAudience: "",
    });
    setIsSubmitted(false);
    setErrors({});
  };

  if (isSubmitted) {
    return (
      <main className="flex-1">
        <div className="mx-auto max-w-2xl px-4 py-12 lg:px-8">
          <Card className="text-center">
            <CardContent className="pt-12 pb-8">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-semibold text-foreground">
                Thank you for your submission!
              </h2>
              <p className="mt-4 text-muted-foreground">
                Your competition has been submitted for review. Once approved,
                it will be available for students to discover.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <Button onClick={resetForm}>Submit Another</Button>
                <Button variant="outline" asChild className="bg-transparent">
                  <a href="/competitions">Browse Competitions</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-2xl px-4 py-12 lg:px-8">
        {/* Page Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-foreground">
            <PlusCircle className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Add Competition
          </h1>
          <p className="mt-2 text-muted-foreground">
            Help students discover new opportunities by submitting a
            competition.
          </p>
        </div>

        <Alert className="mb-8">
          <Shield className="h-4 w-4" />
          <AlertTitle>Verified Submissions Only</AlertTitle>
          <AlertDescription>
            To ensure quality and protect students, we require organizer details
            and official links. All submissions are reviewed before publishing.
          </AlertDescription>
        </Alert>

        <Card>
          <CardHeader>
            <CardTitle>Competition Details</CardTitle>
            <CardDescription>
              Fill in the information below to submit a new competition.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Competition Name */}
              <div className="space-y-2">
                <Label htmlFor="name">Competition Name *</Label>
                <Input
                  id="name"
                  placeholder="e.g., National Mathematics Olympiad"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className={errors.name ? "border-destructive" : ""}
                />
                {errors.name && (
                  <p className="text-sm text-destructive">{errors.name}</p>
                )}
              </div>

              {/* Category and Format */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) =>
                      setFormData({ ...formData, category: value as Category })
                    }
                  >
                    <SelectTrigger
                      id="category"
                      className={errors.category ? "border-destructive" : ""}
                    >
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="STEM">STEM</SelectItem>
                      <SelectItem value="Business">Business</SelectItem>
                      <SelectItem value="Humanities">Humanities</SelectItem>
                      <SelectItem value="Mixed">Mixed</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.category && (
                    <p className="text-sm text-destructive">
                      {errors.category}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="format">Format *</Label>
                  <Select
                    value={formData.format}
                    onValueChange={(value) =>
                      setFormData({ ...formData, format: value as Format })
                    }
                  >
                    <SelectTrigger
                      id="format"
                      className={errors.format ? "border-destructive" : ""}
                    >
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Individual">Individual</SelectItem>
                      <SelectItem value="Team">Team</SelectItem>
                      <SelectItem value="Hybrid">Hybrid</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.format && (
                    <p className="text-sm text-destructive">{errors.format}</p>
                  )}
                </div>
              </div>

              {/* Level and Region */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="level">Level *</Label>
                  <Select
                    value={formData.level}
                    onValueChange={(value) =>
                      setFormData({ ...formData, level: value as Level })
                    }
                  >
                    <SelectTrigger
                      id="level"
                      className={errors.level ? "border-destructive" : ""}
                    >
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Beginner">Beginner</SelectItem>
                      <SelectItem value="Intermediate">Intermediate</SelectItem>
                      <SelectItem value="Advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.level && (
                    <p className="text-sm text-destructive">{errors.level}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="region">Region *</Label>
                  <Select
                    value={formData.region}
                    onValueChange={(value) =>
                      setFormData({ ...formData, region: value as Region })
                    }
                  >
                    <SelectTrigger
                      id="region"
                      className={errors.region ? "border-destructive" : ""}
                    >
                      <SelectValue placeholder="Select region" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Kazakhstan">Kazakhstan</SelectItem>
                      <SelectItem value="Global">Global</SelectItem>
                      <SelectItem value="Asia">Asia</SelectItem>
                      <SelectItem value="Online">Online</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.region && (
                    <p className="text-sm text-destructive">{errors.region}</p>
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the competition, what it involves, who it's for, etc."
                  rows={4}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className={errors.description ? "border-destructive" : ""}
                />
                {errors.description && (
                  <p className="text-sm text-destructive">
                    {errors.description}
                  </p>
                )}
              </div>

              {/* Organizer Section */}
              <div className="border-t border-border pt-6">
                <div className="mb-4 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-muted-foreground" />
                  <h3 className="font-semibold text-foreground">Organizer Information</h3>
                </div>
                <p className="mb-4 text-sm text-muted-foreground">
                  This information helps us verify the authenticity of the submission.
                </p>

                <div className="space-y-4">
                  {/* Organizer Name and Role */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="organizerName">Organizer Name *</Label>
                      <Input
                        id="organizerName"
                        placeholder="e.g., Ministry of Education"
                        value={formData.organizerName}
                        onChange={(e) =>
                          setFormData({ ...formData, organizerName: e.target.value })
                        }
                        className={errors.organizerName ? "border-destructive" : ""}
                      />
                      {errors.organizerName && (
                        <p className="text-sm text-destructive">{errors.organizerName}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="organizerRole">Organizer Role *</Label>
                      <Select
                        value={formData.organizerRole}
                        onValueChange={(value) =>
                          setFormData({ ...formData, organizerRole: value as OrganizerRole })
                        }
                      >
                        <SelectTrigger
                          id="organizerRole"
                          className={errors.organizerRole ? "border-destructive" : ""}
                        >
                          <SelectValue placeholder="Select role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="teacher">Teacher</SelectItem>
                          <SelectItem value="university">University</SelectItem>
                          <SelectItem value="ngo">NGO / Foundation</SelectItem>
                          <SelectItem value="company">Company</SelectItem>
                          <SelectItem value="student">Student Organization</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.organizerRole && (
                        <p className="text-sm text-destructive">{errors.organizerRole}</p>
                      )}
                    </div>
                  </div>

                  {/* Official Website */}
                  <div className="space-y-2">
                    <Label htmlFor="officialWebsite">Official Website or Social Media *</Label>
                    <Input
                      id="officialWebsite"
                      type="url"
                      placeholder="https://..."
                      value={formData.officialWebsite}
                      onChange={(e) =>
                        setFormData({ ...formData, officialWebsite: e.target.value })
                      }
                      className={errors.officialWebsite ? "border-destructive" : ""}
                    />
                    <p className="text-xs text-muted-foreground">
                      Link to the official competition page or organizer's social media
                    </p>
                    {errors.officialWebsite && (
                      <p className="text-sm text-destructive">{errors.officialWebsite}</p>
                    )}
                  </div>

                  {/* Contact Email */}
                  <div className="space-y-2">
                    <Label htmlFor="contactEmail">Contact Email *</Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      placeholder="organizer@example.com"
                      value={formData.contactEmail}
                      onChange={(e) =>
                        setFormData({ ...formData, contactEmail: e.target.value })
                      }
                      className={errors.contactEmail ? "border-destructive" : ""}
                    />
                    <p className="text-xs text-muted-foreground">
                      This email will not be displayed publicly, only used for verification
                    </p>
                    {errors.contactEmail && (
                      <p className="text-sm text-destructive">{errors.contactEmail}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Eligibility Section */}
              <div className="border-t border-border pt-6">
                <div className="mb-4 flex items-center gap-2">
                  <Info className="h-5 w-5 text-muted-foreground" />
                  <h3 className="font-semibold text-foreground">Eligibility & Deadline</h3>
                </div>

                <div className="space-y-4">
                  {/* Target Audience */}
                  <div className="space-y-2">
                    <Label htmlFor="targetAudience">Target Audience / Eligibility *</Label>
                    <Textarea
                      id="targetAudience"
                      placeholder="e.g., Students in grades 9-12 in Kazakhstan"
                      rows={2}
                      value={formData.targetAudience}
                      onChange={(e) =>
                        setFormData({ ...formData, targetAudience: e.target.value })
                      }
                      className={errors.targetAudience ? "border-destructive" : ""}
                    />
                    {errors.targetAudience && (
                      <p className="text-sm text-destructive">{errors.targetAudience}</p>
                    )}
                  </div>

                  {/* Deadline */}
                  <div className="space-y-2">
                    <Label htmlFor="deadline">Registration Deadline *</Label>
                    <Input
                      id="deadline"
                      type="date"
                      value={formData.deadline}
                      onChange={(e) =>
                        setFormData({ ...formData, deadline: e.target.value })
                      }
                      className={errors.deadline ? "border-destructive" : ""}
                    />
                    {errors.deadline && (
                      <p className="text-sm text-destructive">{errors.deadline}</p>
                    )}
                  </div>

                  {/* Optional Registration Link */}
                  <div className="space-y-2">
                    <Label htmlFor="link">Registration Link (optional)</Label>
                    <Input
                      id="link"
                      type="url"
                      placeholder="https://..."
                      value={formData.link}
                      onChange={(e) =>
                        setFormData({ ...formData, link: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>

              <Button type="submit" className="w-full" size="lg">
                Submit Competition
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
