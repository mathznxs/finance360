import { createClient } from "@/lib/supabase/server";
import { TasksHeader } from "@/components/tasks/TasksHeader";
import { TasksBoard } from "@/components/tasks/TasksBoard";

export default async function TasksPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: tasks } = await supabase
    .from("tasks")
    .select("*")
    .eq("user_id", user.id)
    .order("priority", { ascending: true })
    .order("due_date", { ascending: true });

  // Group tasks by status
  const pendingTasks = tasks?.filter((t) => t.status === "pending") || [];
  const inProgressTasks = tasks?.filter((t) => t.status === "in_progress") || [];
  const completedTasks = tasks?.filter((t) => t.status === "completed") || [];

  return (
    <div className="space-y-6">
      <TasksHeader totalTasks={tasks?.length || 0} pendingCount={pendingTasks.length} />

      <TasksBoard
        pendingTasks={pendingTasks}
        inProgressTasks={inProgressTasks}
        completedTasks={completedTasks}
      />
    </div>
  );
}
