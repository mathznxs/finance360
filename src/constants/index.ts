import {
  LayoutDashboard,
  Wallet,
  CheckSquare,
  Flame,
  Calendar,
  Bot,
  Settings,
  LogOut,
  TrendingUp,
  Target,
  CreditCard,
  PiggyBank,
  type LucideIcon,
} from "lucide-react";

export interface SidebarLink {
  icon: LucideIcon;
  route: string;
  label: string;
  badge?: number;
}

export const sidebarLinks: SidebarLink[] = [
  {
    icon: LayoutDashboard,
    route: "/dashboard",
    label: "Dashboard",
  },
  {
    icon: Wallet,
    route: "/finance",
    label: "Finanças",
  },
  {
    icon: CheckSquare,
    route: "/tasks",
    label: "Tarefas",
  },
  {
    icon: Flame,
    route: "/habits",
    label: "Hábitos",
  },
  {
    icon: Calendar,
    route: "/calendar",
    label: "Agenda",
  },
  {
    icon: Bot,
    route: "/assistant",
    label: "Assistente IA",
  },
];

export const financeSubLinks: SidebarLink[] = [
  {
    icon: TrendingUp,
    route: "/finance/transactions",
    label: "Transações",
  },
  {
    icon: CreditCard,
    route: "/finance/accounts",
    label: "Contas",
  },
  {
    icon: Target,
    route: "/finance/goals",
    label: "Metas",
  },
  {
    icon: PiggyBank,
    route: "/finance/budget",
    label: "Orçamento",
  },
];

export const bottomLinks: SidebarLink[] = [
  {
    icon: Settings,
    route: "/settings",
    label: "Configurações",
  },
];

// Priority levels for tasks
export const priorityLevels = [
  { value: 1, label: "Urgente", color: "destructive" },
  { value: 2, label: "Alta", color: "warning" },
  { value: 3, label: "Média", color: "primary" },
  { value: 4, label: "Baixa", color: "muted" },
] as const;

// Task categories
export const taskCategories = [
  { value: "personal", label: "Pessoal", color: "#6366f1" },
  { value: "work", label: "Trabalho", color: "#3b82f6" },
  { value: "health", label: "Saúde", color: "#10b981" },
  { value: "finance", label: "Finanças", color: "#f59e0b" },
  { value: "learning", label: "Aprendizado", color: "#8b5cf6" },
] as const;

// Habit frequencies
export const habitFrequencies = [
  { value: "daily", label: "Diário" },
  { value: "weekly", label: "Semanal" },
  { value: "specific_days", label: "Dias específicos" },
] as const;

// Days of week for habits
export const daysOfWeek = [
  { value: 0, label: "Dom", fullLabel: "Domingo" },
  { value: 1, label: "Seg", fullLabel: "Segunda" },
  { value: 2, label: "Ter", fullLabel: "Terça" },
  { value: 3, label: "Qua", fullLabel: "Quarta" },
  { value: 4, label: "Qui", fullLabel: "Quinta" },
  { value: 5, label: "Sex", fullLabel: "Sexta" },
  { value: 6, label: "Sáb", fullLabel: "Sábado" },
] as const;

// Account types for finance
export const accountTypes = [
  { value: "checking", label: "Conta Corrente", icon: CreditCard },
  { value: "savings", label: "Poupança", icon: PiggyBank },
  { value: "credit", label: "Cartão de Crédito", icon: CreditCard },
  { value: "investment", label: "Investimentos", icon: TrendingUp },
  { value: "cash", label: "Dinheiro", icon: Wallet },
] as const;

// Transaction types
export const transactionTypes = [
  { value: "income", label: "Receita", color: "#10b981" },
  { value: "expense", label: "Despesa", color: "#ef4444" },
  { value: "transfer", label: "Transferência", color: "#6366f1" },
] as const;

// Event recurrence options
export const recurrenceOptions = [
  { value: "none", label: "Não repetir" },
  { value: "daily", label: "Diário" },
  { value: "weekly", label: "Semanal" },
  { value: "monthly", label: "Mensal" },
  { value: "yearly", label: "Anual" },
] as const;

// Default habit icons
export const habitIcons = [
  "star",
  "heart",
  "zap",
  "book",
  "dumbbell",
  "moon",
  "sun",
  "coffee",
  "code",
  "music",
  "camera",
  "pen",
] as const;

// Default habit colors
export const habitColors = [
  "#6366f1", // Indigo
  "#8b5cf6", // Violet
  "#ec4899", // Pink
  "#ef4444", // Red
  "#f59e0b", // Amber
  "#10b981", // Emerald
  "#14b8a6", // Teal
  "#3b82f6", // Blue
  "#06b6d4", // Cyan
] as const;
