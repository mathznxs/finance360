"use client";

import { Plus, ListFilter } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TasksHeaderProps {
  totalTasks: number;
  pendingCount: number;
}

export function TasksHeader({ totalTasks, pendingCount }: TasksHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Tarefas</h1>
        <p className="mt-1 text-muted-foreground">
          {totalTasks} tarefas • {pendingCount} pendentes
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm">
          <ListFilter className="mr-2 h-4 w-4" />
          Filtrar
        </Button>
        <Button className="gradient-primary text-primary-foreground">
          <Plus className="mr-2 h-4 w-4" />
          Nova tarefa
        </Button>
      </div>
    </div>
  );
}
