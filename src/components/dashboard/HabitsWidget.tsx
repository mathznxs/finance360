"use client";

import Link from "next/link";
import { Flame, ArrowRight, Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HabitLog {
  id: string;
  completed_at: string;
}

interface Habit {
  id: string;
  name: string;
  description: string | null;
  color: string;
  icon: string;
  current_streak: number;
  best_streak: number;
  habit_logs: HabitLog[];
}

interface HabitsWidgetProps {
  habits: Habit[];
}

export function HabitsWidget({ habits }: HabitsWidgetProps) {
  const today = new Date().toISOString().split("T")[0];

  const isCompletedToday = (habit: Habit) => {
    return habit.habit_logs?.some((log) => log.completed_at === today);
  };

  const completedCount = habits.filter(isCompletedToday).length;
  const progress = habits.length > 0 ? (completedCount / habits.length) * 100 : 0;

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
            <Flame className="h-5 w-5 text-accent" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Hábitos</h3>
            <p className="text-sm text-muted-foreground">
              {completedCount}/{habits.length} hoje
            </p>
          </div>
        </div>
        <Link href="/habits">
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            Ver todos
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </Link>
      </div>

      {/* Progress Ring */}
      <div className="mb-6 flex items-center justify-center">
        <div className="relative h-32 w-32">
          {/* Background ring */}
          <svg className="h-full w-full -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="56"
              strokeWidth="12"
              fill="none"
              className="stroke-secondary"
            />
            <circle
              cx="64"
              cy="64"
              r="56"
              strokeWidth="12"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 56}`}
              strokeDashoffset={`${2 * Math.PI * 56 * (1 - progress / 100)}`}
              strokeLinecap="round"
              className="stroke-accent transition-all duration-500"
            />
          </svg>
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-foreground">{Math.round(progress)}%</span>
            <span className="text-xs text-muted-foreground">completo</span>
          </div>
        </div>
      </div>

      {/* Habits List */}
      {habits.length === 0 ? (
        <div className="text-center">
          <p className="text-sm text-muted-foreground">Nenhum hábito cadastrado.</p>
          <Link href="/habits/new">
            <Button className="mt-4" variant="outline" size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Criar hábito
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-2">
          {habits.slice(0, 5).map((habit) => {
            const completed = isCompletedToday(habit);

            return (
              <div
                key={habit.id}
                className={cn(
                  "flex items-center gap-3 rounded-xl p-3 transition-all",
                  completed
                    ? "bg-success/10 border border-success/20"
                    : "bg-secondary/30 border border-transparent hover:border-border"
                )}
              >
                <button
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all",
                    completed
                      ? "bg-success text-success-foreground"
                      : "border-2 border-dashed border-muted-foreground/50 hover:border-accent hover:bg-accent/10"
                  )}
                  style={{ borderColor: completed ? undefined : habit.color }}
                >
                  {completed && <Check className="h-4 w-4" />}
                </button>

                <div className="flex-1 min-w-0">
                  <p
                    className={cn(
                      "text-sm font-medium truncate",
                      completed ? "text-success" : "text-foreground"
                    )}
                  >
                    {habit.name}
                  </p>
                  {habit.current_streak > 0 && (
                    <p className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Flame className="h-3 w-3 text-warning" />
                      {habit.current_streak} dias seguidos
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
