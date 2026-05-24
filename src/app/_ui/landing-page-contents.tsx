"use client";

import Link from "next/link";
import { BarChart3, ListTodo, Settings2, Timer } from "lucide-react";

import { Button } from "@/components/ui/button";


const FEATURES = [
  {
    description: 'Stay in the zone with a customizable Pomodoro-style timer. Work in focused intervals with built-in breaks to maintain peak productivity.',
    icon: Timer,
    title: "Focus Timer"
  },
  {
    description: 'Organize your work into clear, actionable tasks. Prioritize what matters and check off items as you complete them.',
    icon: ListTodo,
    title: "Task Management"
  },
  {
    description: 'Track your focus sessions over time.Build streaks, see your most productive days, and watch your habits improve.',
    icon: BarChart3,
    title: "Statistics & Streaks"
  },
  {
    description: "Tailor timer durations, break lengths, and notifications to fit your personal workflow.",
    icon: Settings2,
    title: "Customization",
  }
]

export const LandingPageContents = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full gap-6">
      <h1 className="text-4xl font-bold">Welcome</h1>
      <p className="text-muted-foreground text-lg">
        Next.js + tRPC + Better Auth + Drizzle + Neon
      </p>
      <Link href="/login">
        <Button size="lg">Get Started</Button>
      </Link>
    </div>
  );
};
