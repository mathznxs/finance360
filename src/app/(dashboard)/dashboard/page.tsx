import { createClient } from "@/lib/supabase/server";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { QuickStats } from "@/components/dashboard/QuickStats";
import { HabitsWidget } from "@/components/dashboard/HabitsWidget";
import { TasksWidget } from "@/components/dashboard/TasksWidget";
import { FinanceWidget } from "@/components/dashboard/FinanceWidget";
import { CalendarWidget } from "@/components/dashboard/CalendarWidget";
import { AIInsights } from "@/components/dashboard/AIInsights";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  // Fetch dashboard data in parallel
  const [
    { data: profile },
    { data: tasks },
    { data: habits },
    { data: events },
    { data: accounts },
    { data: recentTransactions },
  ] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).single(),
    supabase
      .from("tasks")
      .select("*")
      .eq("user_id", user.id)
      .neq("status", "completed")
      .order("due_date", { ascending: true })
      .limit(5),
    supabase
      .from("habits")
      .select("*, habit_logs(*)")
      .eq("user_id", user.id)
      .eq("is_active", true)
      .limit(6),
    supabase
      .from("events")
      .select("*")
      .eq("user_id", user.id)
      .gte("start_time", new Date().toISOString())
      .order("start_time", { ascending: true })
      .limit(5),
    supabase
      .from("accounts")
      .select("*")
      .eq("user_id", user.id)
      .eq("is_active", true),
    supabase
      .from("transactions")
      .select("*, categories(*)")
      .eq("user_id", user.id)
      .order("date", { ascending: false })
      .limit(5),
  ]);

  // Calculate stats
  const pendingTasks = tasks?.length || 0;
  const totalBalance =
    accounts?.reduce((sum, acc) => sum + Number(acc.balance), 0) || 0;
  const todayHabits = habits?.filter((h) => {
    const today = new Date().toISOString().split("T")[0];
    return h.habit_logs?.some(
      (log: { completed_at: string }) => log.completed_at === today
    );
  }).length || 0;
  const totalHabits = habits?.length || 0;
  const upcomingEvents = events?.length || 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <DashboardHeader userName={profile?.full_name || "Usuário"} />

      {/* Quick Stats */}
      <QuickStats
        pendingTasks={pendingTasks}
        totalBalance={totalBalance}
        habitsCompleted={todayHabits}
        totalHabits={totalHabits}
        upcomingEvents={upcomingEvents}
      />

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Tasks & Calendar */}
        <div className="space-y-6 lg:col-span-2">
          <TasksWidget tasks={tasks || []} />
          <CalendarWidget events={events || []} />
        </div>

        {/* Right Column - Habits & Finance */}
        <div className="space-y-6">
          <HabitsWidget habits={habits || []} />
          <FinanceWidget
            accounts={accounts || []}
            transactions={recentTransactions || []}
            totalBalance={totalBalance}
          />
        </div>
      </div>

      {/* AI Insights */}
      <AIInsights
        tasksCount={pendingTasks}
        habitsProgress={(todayHabits / Math.max(totalHabits, 1)) * 100}
        balance={totalBalance}
      />
    </div>
  );
}
