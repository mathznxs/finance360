"use client";

import { Wallet, TrendingUp, TrendingDown, Target } from "lucide-react";
import { cn } from "@/lib/utils";

interface FinanceOverviewProps {
  totalBalance: number;
  monthlyIncome: number;
  monthlyExpense: number;
  goalsCount: number;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
};

export function FinanceOverview({
  totalBalance,
  monthlyIncome,
  monthlyExpense,
  goalsCount,
}: FinanceOverviewProps) {
  const netBalance = monthlyIncome - monthlyExpense;

  const stats = [
    {
      title: "Saldo Total",
      value: formatCurrency(totalBalance),
      icon: Wallet,
      color: totalBalance >= 0 ? "text-success" : "text-destructive",
      bgColor: totalBalance >= 0 ? "bg-success/10" : "bg-destructive/10",
      borderColor: totalBalance >= 0 ? "border-success/20" : "border-destructive/20",
    },
    {
      title: "Receitas do Mês",
      value: formatCurrency(monthlyIncome),
      icon: TrendingUp,
      color: "text-success",
      bgColor: "bg-success/10",
      borderColor: "border-success/20",
    },
    {
      title: "Despesas do Mês",
      value: formatCurrency(monthlyExpense),
      icon: TrendingDown,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
      borderColor: "border-destructive/20",
    },
    {
      title: "Metas Ativas",
      value: goalsCount.toString(),
      subtitle: "em progresso",
      icon: Target,
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/20",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.title}
            className={cn(
              "rounded-2xl border bg-card p-6 transition-all hover:shadow-lg",
              stat.borderColor
            )}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                <p className={cn("mt-2 text-2xl font-bold", stat.color)}>{stat.value}</p>
                {stat.subtitle && (
                  <p className="mt-1 text-xs text-muted-foreground">{stat.subtitle}</p>
                )}
              </div>
              <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl", stat.bgColor)}>
                <Icon className={cn("h-6 w-6", stat.color)} />
              </div>
            </div>
          </div>
        );
      })}

      {/* Net Balance indicator */}
      <div className="col-span-full rounded-2xl border border-border bg-gradient-to-r from-card to-secondary/30 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Balanço do Mês</p>
            <p
              className={cn(
                "mt-1 text-3xl font-bold",
                netBalance >= 0 ? "text-success" : "text-destructive"
              )}
            >
              {netBalance >= 0 ? "+" : ""}
              {formatCurrency(netBalance)}
            </p>
          </div>
          <div
            className={cn(
              "flex items-center gap-2 rounded-full px-4 py-2",
              netBalance >= 0 ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
            )}
          >
            {netBalance >= 0 ? (
              <TrendingUp className="h-5 w-5" />
            ) : (
              <TrendingDown className="h-5 w-5" />
            )}
            <span className="font-medium">
              {netBalance >= 0 ? "Positivo" : "Negativo"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
