"use client";

import { useState } from "react";
import { Plus, ArrowUpRight, ArrowDownRight, ArrowLeftRight, Filter, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface Category {
  id: string;
  name: string;
  color: string;
}

interface Account {
  id: string;
  name: string;
}

interface Transaction {
  id: string;
  type: string;
  amount: number;
  description: string | null;
  date: string;
  categories: Category | null;
  accounts: Account | null;
}

interface TransactionsListProps {
  transactions: Transaction[];
  categories: Category[];
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
};

const typeConfig = {
  income: { icon: ArrowUpRight, label: "Receita", color: "text-success", bgColor: "bg-success/10" },
  expense: { icon: ArrowDownRight, label: "Despesa", color: "text-destructive", bgColor: "bg-destructive/10" },
  transfer: { icon: ArrowLeftRight, label: "Transferência", color: "text-primary", bgColor: "bg-primary/10" },
};

export function TransactionsList({ transactions, categories }: TransactionsListProps) {
  const [filter, setFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTransactions = transactions.filter((t) => {
    const matchesType = filter === "all" || t.type === filter;
    const matchesSearch =
      searchQuery === "" ||
      t.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.categories?.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Transações</h3>
          <p className="text-sm text-muted-foreground">
            {transactions.length} transações recentes
          </p>
        </div>
        <Button className="gradient-primary text-primary-foreground">
          <Plus className="mr-2 h-4 w-4" />
          Nova transação
        </Button>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar transações..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          {[
            { value: "all", label: "Todas" },
            { value: "income", label: "Receitas" },
            { value: "expense", label: "Despesas" },
          ].map((option) => (
            <Button
              key={option.value}
              variant={filter === option.value ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(option.value)}
              className={filter === option.value ? "gradient-primary text-primary-foreground" : ""}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Transactions List */}
      {filteredTransactions.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <Filter className="h-8 w-8 text-muted-foreground" />
          </div>
          <p className="font-medium text-foreground">Nenhuma transação encontrada</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {searchQuery ? "Tente buscar com outros termos." : "Adicione sua primeira transação."}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {filteredTransactions.map((transaction) => {
            const config = typeConfig[transaction.type as keyof typeof typeConfig];
            const Icon = config.icon;

            return (
              <div
                key={transaction.id}
                className="flex items-center gap-4 rounded-xl border border-border/50 bg-secondary/30 p-4 transition-all hover:border-primary/50"
              >
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", config.bgColor)}>
                  <Icon className={cn("h-5 w-5", config.color)} />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">
                    {transaction.description || transaction.categories?.name || "Transação"}
                  </p>
                  <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{new Date(transaction.date).toLocaleDateString("pt-BR")}</span>
                    {transaction.accounts && (
                      <>
                        <span>•</span>
                        <span>{transaction.accounts.name}</span>
                      </>
                    )}
                    {transaction.categories && (
                      <>
                        <span>•</span>
                        <span
                          className="inline-flex items-center gap-1 rounded-full px-2 py-0.5"
                          style={{ backgroundColor: `${transaction.categories.color}20` }}
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: transaction.categories.color }}
                          />
                          {transaction.categories.name}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <p className={cn("text-lg font-semibold", config.color)}>
                  {transaction.type === "income" ? "+" : transaction.type === "expense" ? "-" : ""}
                  {formatCurrency(Math.abs(Number(transaction.amount)))}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
