"use client";

import { Plus, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HabitsHeaderProps {
  totalHabits: number;
  activeStreaks: number;
}

export function HabitsHeader({ totalHabits, activeStreaks }: HabitsHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Hábitos</h1>
        <p className="mt-1 flex items-center gap-2 text-muted-foreground">
          {totalHabits} hábitos ativos
          {activeStreaks > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-warning/10 px-2 py-0.5 text-xs font-medium text-warning">
              <Flame className="h-3 w-3" />
              {activeStreaks} dias de streak
            </span>
          )}
        </p>
      </div>

      <Button className="gradient-accent text-accent-foreground glow-accent">
        <Plus className="mr-2 h-4 w-4" />
        Novo hábito
      </Button>
    </div>
  );
}
