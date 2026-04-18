"use client";

import { useMemo } from "react";
import { BarChart3 } from "lucide-react";

interface Transaction {
  id: string;
  type: string;
  amount: number;
  date: string;
}

interface FinanceChartsProps {
  transactions: Transaction[];
}

export function FinanceCharts({ transactions }: FinanceChartsProps) {
  const chartData = useMemo(() => {
    // Group transactions by day for the last 7 days
    const last7Days: { date: string; income: number; expense: number }[] = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];
      
      const dayTransactions = transactions.filter((t) => t.date === dateStr);
      const income = dayTransactions
        .filter((t) => t.type === "income")
        .reduce((sum, t) => sum + Number(t.amount), 0);
      const expense = dayTransactions
        .filter((t) => t.type === "expense")
        .reduce((sum, t) => sum + Number(t.amount), 0);
      
      last7Days.push({
        date: date.toLocaleDateString("pt-BR", { weekday: "short" }),
        income,
        expense,
      });
    }
    
    return last7Days;
  }, [transactions]);

  const maxValue = Math.max(
    ...chartData.map((d) => Math.max(d.income, d.expense)),
    100
  );

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-chart-1/10">
          <BarChart3 className="h-5 w-5 text-chart-1" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Últimos 7 dias</h3>
          <p className="text-sm text-muted-foreground">Receitas vs Despesas</p>
        </div>
      </div>

      {/* Legend */}
      <div className="mb-6 flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-success" />
          <span className="text-sm text-muted-foreground">Receitas</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-destructive" />
          <span className="text-sm text-muted-foreground">Despesas</span>
        </div>
      </div>

      {/* Simple Bar Chart */}
      <div className="flex items-end justify-between gap-2 h-48">
        {chartData.map((day, index) => (
          <div key={index} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex w-full flex-1 items-end justify-center gap-1">
              {/* Income bar */}
              <div
                className="w-3 rounded-t-sm bg-success transition-all duration-300"
                style={{
                  height: `${Math.max((day.income / maxValue) * 100, 2)}%`,
                }}
              />
              {/* Expense bar */}
              <div
                className="w-3 rounded-t-sm bg-destructive transition-all duration-300"
                style={{
                  height: `${Math.max((day.expense / maxValue) * 100, 2)}%`,
                }}
              />
            </div>
            <span className="text-xs text-muted-foreground capitalize">{day.date}</span>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl bg-secondary/30 p-4">
        <div>
          <p className="text-sm text-muted-foreground">Total Receitas</p>
          <p className="text-lg font-semibold text-success">
            {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
              chartData.reduce((sum, d) => sum + d.income, 0)
            )}
          </p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Total Despesas</p>
          <p className="text-lg font-semibold text-destructive">
            {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
              chartData.reduce((sum, d) => sum + d.expense, 0)
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
