"use client";

import { CheckSquare, Wallet, Flame, Calendar, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuickStatsProps {
  pendingTasks: number;
  totalBalance: number;
  habitsCompleted: number;
  totalHabits: number;
  upcomingEvents: number;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
};

export function QuickStats({
  pendingTasks,
  totalBalance,
  habitsCompleted,
  totalHabits,
  upcomingEvents,
}: QuickStatsProps) {
  const habitsPercentage = totalHabits > 0 ? Math.round((habitsCompleted / totalHabits) * 100) : 0;

  const stats = [
    {
      title: "Tarefas Pendentes",
      value: pendingTasks.toString(),
      subtitle: "para fazer",
      icon: CheckSquare,
      color: "primary",
      trend: pendingTasks > 5 ? "up" : "down",
    },
    {
      title: "Saldo Total",
      value: formatCurrency(totalBalance),
      subtitle: totalBalance >= 0 ? "positivo" : "negativo",
      icon: Wallet,
      color: totalBalance >= 0 ? "success" : "destructive",
      trend: totalBalance >= 0 ? "up" : "down",
    },
    {
      title: "Hábitos Hoje",
      value: `${habitsCompleted}/${totalHabits}`,
      subtitle: `${habitsPercentage}% completo`,
      icon: Flame,
      color: habitsPercentage >= 80 ? "success" : habitsPercentage >= 50 ? "warning" : "destructive",
      trend: habitsPercentage >= 50 ? "up" : "down",
    },
    {
      title: "Eventos",
      value: upcomingEvents.toString(),
      subtitle: "próximos",
      icon: Calendar,
      color: "accent",
      trend: null,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        const colorClasses = {
          primary: "bg-primary/10 text-primary border-primary/20",
          success: "bg-success/10 text-success border-success/20",
          warning: "bg-warning/10 text-warning border-warning/20",
          destructive: "bg-destructive/10 text-destructive border-destructive/20",
          accent: "bg-accent/10 text-accent border-accent/20",
        };

        return (
          <div
            key={stat.title}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
          >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/5 opacity-0 transition-opacity group-hover:opacity-100" />

            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                <p className="mt-2 text-2xl font-bold text-foreground">{stat.value}</p>
                <div className="mt-1 flex items-center gap-1">
                  {stat.trend && (
                    <span
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-full",
                        stat.trend === "up" ? "bg-success/20 text-success" : "bg-destructive/20 text-destructive"
                      )}
                    >
                      {stat.trend === "up" ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                    </span>
                  )}
                  <span className="text-xs text-muted-foreground">{stat.subtitle}</span>
                </div>
              </div>

              <div
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-xl border",
                  colorClasses[stat.color as keyof typeof colorClasses]
                )}
              >
                <Icon className="h-6 w-6" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
