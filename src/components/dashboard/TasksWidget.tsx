"use client";

import Link from "next/link";
import { CheckSquare, Plus, ArrowRight, Circle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Task {
  id: string;
  title: string;
  description: string | null;
  priority: number;
  category: string;
  status: string;
  due_date: string | null;
}

interface TasksWidgetProps {
  tasks: Task[];
}

const priorityConfig = {
  1: { label: "Urgente", color: "bg-destructive", textColor: "text-destructive" },
  2: { label: "Alta", color: "bg-warning", textColor: "text-warning" },
  3: { label: "Média", color: "bg-primary", textColor: "text-primary" },
  4: { label: "Baixa", color: "bg-muted", textColor: "text-muted-foreground" },
};

const formatDueDate = (date: string | null) => {
  if (!date) return null;
  const dueDate = new Date(date);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  if (dueDate.toDateString() === today.toDateString()) {
    return { text: "Hoje", urgent: true };
  }
  if (dueDate.toDateString() === tomorrow.toDateString()) {
    return { text: "Amanhã", urgent: false };
  }
  if (dueDate < today) {
    return { text: "Atrasada", urgent: true };
  }
  return {
    text: dueDate.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }),
    urgent: false,
  };
};

export function TasksWidget({ tasks }: TasksWidgetProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <CheckSquare className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Tarefas</h3>
            <p className="text-sm text-muted-foreground">{tasks.length} pendentes</p>
          </div>
        </div>
        <Link href="/tasks">
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            Ver todas
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </Link>
      </div>

      {/* Tasks List */}
      {tasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
            <CheckCircle2 className="h-8 w-8 text-success" />
          </div>
          <p className="font-medium text-foreground">Tudo em dia!</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Você não tem tarefas pendentes.
          </p>
          <Link href="/tasks/new">
            <Button className="mt-4" variant="outline" size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Nova tarefa
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => {
            const priority = priorityConfig[task.priority as keyof typeof priorityConfig] || priorityConfig[3];
            const dueInfo = formatDueDate(task.due_date);

            return (
              <div
                key={task.id}
                className="group flex items-start gap-3 rounded-xl border border-border/50 bg-secondary/30 p-4 transition-all hover:border-primary/50 hover:bg-secondary/50"
              >
                <button className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-muted-foreground/50 transition-colors hover:border-primary hover:bg-primary/10">
                  <Circle className="h-3 w-3 text-transparent" />
                </button>

                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{task.title}</p>
                  {task.description && (
                    <p className="mt-0.5 text-sm text-muted-foreground truncate">
                      {task.description}
                    </p>
                  )}
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                        priority.color + "/20",
                        priority.textColor
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full", priority.color)} />
                      {priority.label}
                    </span>
                    {dueInfo && (
                      <span
                        className={cn(
                          "text-xs",
                          dueInfo.urgent ? "text-destructive" : "text-muted-foreground"
                        )}
                      >
                        {dueInfo.text}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Add task button */}
          <Link href="/tasks/new">
            <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-border py-3 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary">
              <Plus className="h-4 w-4" />
              Adicionar tarefa
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}
