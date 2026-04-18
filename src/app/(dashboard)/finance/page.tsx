import { createClient } from "@/lib/supabase/server";
import { FinanceOverview } from "@/components/finance/FinanceOverview";
import { AccountsList } from "@/components/finance/AccountsList";
import { TransactionsList } from "@/components/finance/TransactionsList";
import { FinanceCharts } from "@/components/finance/FinanceCharts";

export default async function FinancePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  // Fetch finance data
  const [
    { data: accounts },
    { data: transactions },
    { data: categories },
    { data: goals },
  ] = await Promise.all([
    supabase
      .from("accounts")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("transactions")
      .select("*, categories(*), accounts(*)")
      .eq("user_id", user.id)
      .order("date", { ascending: false })
      .limit(20),
    supabase
      .from("categories")
      .select("*")
      .eq("user_id", user.id)
      .order("name"),
    supabase
      .from("financial_goals")
      .select("*")
      .eq("user_id", user.id)
      .order("deadline", { ascending: true }),
  ]);

  // Calculate totals
  const totalBalance = accounts?.reduce((sum, acc) => sum + Number(acc.balance), 0) || 0;
  
  // Calculate income/expense this month
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split("T")[0];
  
  const monthlyTransactions = transactions?.filter(t => t.date >= startOfMonth) || [];
  const monthlyIncome = monthlyTransactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);
  const monthlyExpense = monthlyTransactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Finanças</h1>
        <p className="mt-1 text-muted-foreground">
          Gerencie suas contas, transações e metas financeiras.
        </p>
      </div>

      {/* Overview Cards */}
      <FinanceOverview
        totalBalance={totalBalance}
        monthlyIncome={monthlyIncome}
        monthlyExpense={monthlyExpense}
        goalsCount={goals?.length || 0}
      />

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Transactions */}
        <div className="lg:col-span-2 space-y-6">
          <TransactionsList
            transactions={transactions || []}
            categories={categories || []}
          />
          <FinanceCharts transactions={transactions || []} />
        </div>

        {/* Right Column - Accounts */}
        <div className="space-y-6">
          <AccountsList accounts={accounts || []} />
        </div>
      </div>
    </div>
  );
}
