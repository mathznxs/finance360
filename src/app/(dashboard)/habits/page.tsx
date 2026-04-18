import { createClient } from "@/lib/supabase/server";
import { HabitsHeader } from "@/components/habits/HabitsHeader";
import { HabitsProgress } from "@/components/habits/HabitsProgress";
import { HabitsList } from "@/components/habits/HabitsList";
import { HabitsHeatmap } from "@/components/habits/HabitsHeatmap";
import { StreakStats } from "@/components/habits/StreakStats";

export default async function HabitsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  // Get habits with logs from last 90 days
  const ninetyDaysAgo = new Date();
  ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

  const { data: habits } = await supabase
    .from("habits")
    .select(`
      *,
      habit_logs (
        id,
        completed_at,
        notes
      )
    `)
    .eq("user_id", user.id)
    .eq("is_active", true)
    .gte("habit_logs.completed_at", ninetyDaysAgo.toISOString().split("T")[0])
    .order("created_at", { ascending: true });

  // Calculate today's progress
  const today = new Date().toISOString().split("T")[0];
  const todayCompleted = habits?.filter((h) =>
    h.habit_logs?.some((log: { completed_at: string }) => log.completed_at === today)
  ).length || 0;
  const totalHabits = habits?.length || 0;

  // Calculate best streak across all habits
  const bestStreak = habits?.reduce((max, h) => Math.max(max, h.best_streak || 0), 0) || 0;
  const totalCurrentStreak = habits?.reduce((sum, h) => sum + (h.current_streak || 0), 0) || 0;

  return (
    <div className="space-y-6">
      <HabitsHeader totalHabits={totalHabits} activeStreaks={totalCurrentStreak} />

      {/* Progress and Stats */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <HabitsProgress completed={todayCompleted} total={totalHabits} />
        </div>
        <StreakStats
          bestStreak={bestStreak}
          totalCurrentStreak={totalCurrentStreak}
          totalHabits={totalHabits}
        />
      </div>

      {/* Habits List */}
      <HabitsList habits={habits || []} />

      {/* Heatmap */}
      <HabitsHeatmap habits={habits || []} />
    </div>
  );
}
