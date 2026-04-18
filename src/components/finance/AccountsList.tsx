"use client";

import { Plus, CreditCard, PiggyBank, Wallet, TrendingUp, Banknote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Account {
  id: string;
  name: string;
  type: string;
  balance: number;
  color: string;
  is_active: boolean;
}

interface AccountsListProps {
  accounts: Account[];
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
};

const accountTypeConfig: Record<string, { icon: typeof CreditCard; label: string }> = {
  checking: { icon: CreditCard, label: "Conta Corrente" },
  savings: { icon: PiggyBank, label: "Poupança" },
  credit: { icon: CreditCard, label: "Cartão de Crédito" },
  investment: { icon: TrendingUp, label: "Investimentos" },
  cash: { icon: Banknote, label: "Dinheiro" },
};

export function AccountsList({ accounts }: AccountsListProps) {
  const totalBalance = accounts.reduce((sum, acc) => sum + Number(acc.balance), 0);

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <Wallet className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Contas</h3>
            <p className="text-sm text-muted-foreground">{accounts.length} ativas</p>
          </div>
        </div>
        <Button variant="outline" size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Nova
        </Button>
      </div>

      {/* Accounts List */}
      {accounts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <Wallet className="h-8 w-8 text-muted-foreground" />
          </div>
          <p className="font-medium text-foreground">Nenhuma conta</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Adicione suas contas bancárias para começar.
          </p>
          <Button className="mt-4" variant="outline">
            <Plus className="mr-2 h-4 w-4" />
            Adicionar conta
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {accounts.map((account) => {
            const config = accountTypeConfig[account.type] || accountTypeConfig.checking;
            const Icon = config.icon;

            return (
              <div
                key={account.id}
                className="flex items-center gap-4 rounded-xl border border-border/50 bg-secondary/30 p-4 transition-all hover:border-primary/50"
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${account.color}20` }}
                >
                  <Icon className="h-6 w-6" style={{ color: account.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{account.name}</p>
                  <p className="text-sm text-muted-foreground">{config.label}</p>
                </div>
                <p
                  className={cn(
                    "text-lg font-semibold",
                    Number(account.balance) >= 0 ? "text-foreground" : "text-destructive"
                  )}
                >
                  {formatCurrency(Number(account.balance))}
                </p>
              </div>
            );
          })}

          {/* Total */}
          <div className="mt-4 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Total</span>
              <span
                className={cn(
                  "text-xl font-bold",
                  totalBalance >= 0 ? "text-success" : "text-destructive"
                )}
              >
                {formatCurrency(totalBalance)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
