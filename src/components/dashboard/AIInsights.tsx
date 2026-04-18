"use client";

import Link from "next/link";
import { Bot, Sparkles, ArrowRight, Lightbulb, TrendingUp, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AIInsightsProps {
  tasksCount: number;
  habitsProgress: number;
  balance: number;
}

export function AIInsights({ tasksCount, habitsProgress, balance }: AIInsightsProps) {
  // Generate insights based on data
  const insights = [];

  if (tasksCount > 5) {
    insights.push({
      type: "warning",
      icon: AlertCircle,
      title: "Muitas tarefas pendentes",
      description: `Você tem ${tasksCount} tarefas para fazer. Considere priorizar as mais urgentes.`,
      action: "Ver tarefas",
      href: "/tasks",
    });
  }

  if (habitsProgress < 50) {
    insights.push({
      type: "info",
      icon: Lightbulb,
      title: "Hora de manter o foco",
      description: `Seus hábitos estão em ${Math.round(habitsProgress)}%. Complete mais para manter seus streaks!`,
      action: "Completar hábitos",
      href: "/habits",
    });
  } else if (habitsProgress >= 80) {
    insights.push({
      type: "success",
      icon: Sparkles,
      title: "Excelente progresso!",
      description: `Você já completou ${Math.round(habitsProgress)}% dos hábitos hoje. Continue assim!`,
      action: "Ver hábitos",
      href: "/habits",
    });
  }

  if (balance < 0) {
    insights.push({
      type: "warning",
      icon: TrendingUp,
      title: "Saldo negativo",
      description: "Revise seus gastos e considere criar um plano para equilibrar as finanças.",
      action: "Ver finanças",
      href: "/finance",
    });
  }

  // Default insight if no specific ones
  if (insights.length === 0) {
    insights.push({
      type: "info",
      icon: Bot,
      title: "Tudo sob controle",
      description: "Seus indicadores estão saudáveis. Continue mantendo a disciplina!",
      action: "Ver assistente",
      href: "/assistant",
    });
  }

  const typeStyles = {
    warning: "from-warning/20 to-warning/5 border-warning/30",
    info: "from-primary/20 to-primary/5 border-primary/30",
    success: "from-success/20 to-success/5 border-success/30",
  };

  const iconStyles = {
    warning: "bg-warning/20 text-warning",
    info: "bg-primary/20 text-primary",
    success: "bg-success/20 text-success",
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-accent glow-accent">
          <Bot className="h-5 w-5 text-accent-foreground" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Insights da IA</h3>
          <p className="text-sm text-muted-foreground">Análise do seu dia</p>
        </div>
      </div>

      {/* Insights Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {insights.map((insight, index) => {
          const Icon = insight.icon;
          const type = insight.type as keyof typeof typeStyles;

          return (
            <div
              key={index}
              className={`rounded-xl border bg-gradient-to-br p-4 ${typeStyles[type]}`}
            >
              <div className="mb-3 flex items-center gap-2">
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${iconStyles[type]}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <h4 className="font-medium text-foreground">{insight.title}</h4>
              </div>
              <p className="mb-4 text-sm text-muted-foreground">{insight.description}</p>
              <Link href={insight.href}>
                <Button variant="ghost" size="sm" className="h-8 px-3 text-xs">
                  {insight.action}
                  <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </Link>
            </div>
          );
        })}
      </div>

      {/* AI Chat prompt */}
      <div className="mt-6 rounded-xl bg-gradient-to-r from-accent/10 to-primary/10 p-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-accent" />
            <div>
              <p className="font-medium text-foreground">Precisa de ajuda?</p>
              <p className="text-sm text-muted-foreground">
                Converse com a IA para planejar seu dia ou tirar dúvidas.
              </p>
            </div>
          </div>
          <Link href="/assistant">
            <Button className="shrink-0 gradient-accent text-accent-foreground">
              Abrir assistente
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
