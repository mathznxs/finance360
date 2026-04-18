"use client";

import { Circle, Clock, CheckCircle2, Plus, AlertCircle } from "lucide-react";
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

interface TasksBoardProps {
  pendingTasks: Task[];
  inProgressTasks: Task[];
  completedTasks: Task[];
}

const priorityConfig = {
  1: { label: "Urgente", color: "bg-destructive", textColor: "text-destructive", borderColor: "border-destructive/30" },
  2: { label: "Alta", color: "bg-warning", textColor: "text-warning", borderColor: "border-warning/30" },
  3: { label: "Média", color: "bg-primary", textColor: "text-primary", borderColor: "border-primary/30" },
  4: { label: "Baixa", color: "bg-muted", textColor: "text-muted-foreground", borderColor: "border-muted" },
};

const categoryColors: Record<string, string> = {
  personal: "#6366f1",
  work: "#3b82f6",
  health: "#10b981",
  finance: "#f59e0b",
  learning: "#8b5cf6",
};

const formatDueDate = (date: string | null) => {
  if (!date) return null;
  const dueDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  if (dueDate < today) {
    return { text: "Atrasada", urgent: true };
  }
  if (dueDate.toDateString() === today.toDateString()) {
    return { text: "Hoje", urgent: true };
  }
  if (dueDate.toDateString() === tomorrow.toDateString()) {
    return { text: "Amanhã", urgent: false };
  }
  return {
    text: dueDate.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }),
    urgent: false,
  };
};

const TaskCard = ({ task }: { task: Task }) => {
  const priority = priorityConfig[task.priority as keyof typeof priorityConfig] || priorityConfig[3];
  const dueInfo = formatDueDate(task.due_date);
  const categoryColor = categoryColors[task.category] || "#6366f1";

  return (
    <div
      className={cn(
        "group rounded-xl border bg-card p-4 transition-all hover:shadow-lg cursor-pointer",
        priority.borderColor
      )}
    >
      <div className="flex items-start gap-3">
        <button
          className={cn(
            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
            task.status === "completed"
              ? "border-success bg-success text-success-foreground"
              : "border-muted-foreground/50 hover:border-primary hover:bg-primary/10"
          )}
        >
          {task.status === "completed" ? (
            <CheckCircle2 className="h-3 w-3" />
          ) : (
            <Circle className="h-3 w-3 text-transparent" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <p
            className={cn(
              "font-medium",
              task.status === "completed"
                ? "text-muted-foreground line-through"
                : "text-foreground"
            )}
          >
            {task.title}
          </p>
          {task.description && (
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
              {task.description}
            </p>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {/* Priority */}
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

            {/* Category */}
            <span
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs"
              style={{
                backgroundColor: `${categoryColor}20`,
                color: categoryColor,
              }}
            >
              {task.category}
            </span>

            {/* Due date */}
            {dueInfo && (
              <span
                className={cn(
                  "inline-flex items-center gap-1 text-xs",
                  dueInfo.urgent ? "text-destructive" : "text-muted-foreground"
                )}
              >
                {dueInfo.urgent && <AlertCircle className="h-3 w-3" />}
                <Clock className="h-3 w-3" />
                {dueInfo.text}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Column = ({
  title,
  tasks,
  icon: Icon,
  color,
  emptyMessage,
}: {
  title: string;
  tasks: Task[];
  icon: typeof Circle;
  color: string;
  emptyMessage: string;
}) => (
  <div className="flex flex-col rounded-2xl border border-border bg-card/50 p-4">
    <div className="mb-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className={cn("flex h-8 w-8 items-center justify-center rounded-lg", color)}>
          <Icon className="h-4 w-4" />
        </div>
        <h3 className="font-semibold text-foreground">{title}</h3>
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-muted px-1.5 text-xs font-medium text-muted-foreground">
          {tasks.length}
        </span>
      </div>
    </div>

    <div className="flex-1 space-y-3">
      {tasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-8 text-center">
          <p className="text-sm text-muted-foreground">{emptyMessage}</p>
        </div>
      ) : (
        tasks.map((task) => <TaskCard key={task.id} task={task} />)
      )}

      {/* Add task button */}
      <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-border py-3 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary">
        <Plus className="h-4 w-4" />
        Adicionar tarefa
      </button>
    </div>
  </div>
);

export function TasksBoard({ pendingTasks, inProgressTasks, completedTasks }: TasksBoardProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Column
        title="A fazer"
        tasks={pendingTasks}
        icon={Circle}
        color="bg-muted text-muted-foreground"
        emptyMessage="Nenhuma tarefa pendente"
      />
      <Column
        title="Em progresso"
        tasks={inProgressTasks}
        icon={Clock}
        color="bg-primary/10 text-primary"
        emptyMessage="Nenhuma tarefa em andamento"
      />
      <Column
        title="Concluídas"
        tasks={completedTasks}
        icon={CheckCircle2}
        color="bg-success/10 text-success"
        emptyMessage="Nenhuma tarefa concluída"
      />
    </div>
  );
}
