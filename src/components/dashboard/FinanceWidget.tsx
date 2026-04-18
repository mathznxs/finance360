"use client";

import Link from "next/link";
import { Wallet, ArrowRight, ArrowUpRight, ArrowDownRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Account {
  id: string;
  name: string;
  type: string;
  balance: number;
  color: string;
}

interface Category {
  id: string;
  name: string;
  color: string;
}

interface Transaction {
  id: string;
  type: string;
  amount: number;
  description: string | null;
  date: string;
  categories: Category | null;
}

interface FinanceWidgetProps {
  accounts: Account[];
  transactions: Transaction[];
  totalBalance: number;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
};

export function FinanceWidget({ accounts, transactions, totalBalance }: FinanceWidgetProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10">
            <Wallet className="h-5 w-5 text-success" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Finanças</h3>
            <p className="text-sm text-muted-foreground">{accounts.length} contas</p>
          </div>
        </div>
        <Link href="/finance">
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            Ver mais
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </Link>
      </div>

      {/* Total Balance */}
      <div className="mb-6 rounded-xl bg-gradient-to-br from-success/20 to-primary/10 p-4">
        <p className="text-sm text-muted-foreground">Saldo total</p>
        <p
          className={cn(
            "mt-1 text-2xl font-bold",
            totalBalance >= 0 ? "text-success" : "text-destructive"
          )}
        >
          {formatCurrency(totalBalance)}
        </p>
      </div>

      {/* Recent Transactions */}
      <div>
        <p className="mb-3 text-sm font-medium text-muted-foreground">Últimas transações</p>
        {transactions.length === 0 ? (
          <div className="text-center py-4">
            <p className="text-sm text-muted-foreground">Nenhuma transação.</p>
            <Link href="/finance/transactions/new">
              <Button className="mt-3" variant="outline" size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Adicionar
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {transactions.slice(0, 4).map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center gap-3 rounded-lg bg-secondary/30 p-3"
              >
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg",
                    transaction.type === "income"
                      ? "bg-success/20 text-success"
                      : "bg-destructive/20 text-destructive"
                  )}
                >
                  {transaction.type === "income" ? (
                    <ArrowUpRight className="h-4 w-4" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {transaction.description || transaction.categories?.name || "Transação"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(transaction.date).toLocaleDateString("pt-BR")}
                  </p>
                </div>
                <p
                  className={cn(
                    "text-sm font-semibold",
                    transaction.type === "income" ? "text-success" : "text-destructive"
                  )}
                >
                  {transaction.type === "income" ? "+" : "-"}
                  {formatCurrency(Math.abs(Number(transaction.amount)))}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
