import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  Zap,
  CheckSquare,
  Flame,
  Wallet,
  Calendar,
  Bot,
  ArrowRight,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Wallet,
    title: "Finanças",
    description: "Controle total de receitas, despesas, contas e metas financeiras.",
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    icon: CheckSquare,
    title: "Tarefas",
    description: "Sistema de tarefas com priorização inteligente e categorias.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Flame,
    title: "Hábitos",
    description: "Streaks rígidos, heatmap visual e acompanhamento diário.",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Calendar,
    title: "Agenda",
    description: "Calendário integrado com eventos e lembretes automáticos.",
    color: "text-warning",
    bgColor: "bg-warning/10",
  },
  {
    icon: Bot,
    title: "IA Assistente",
    description: "Inteligência artificial para planejar e otimizar seu dia.",
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
  },
];

export default async function LandingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // If user is logged in, redirect to dashboard
  if (user) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-background gradient-mesh">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary glow-primary">
              <Zap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">DisciplineOS</span>
          </Link>

          <div className="flex items-center gap-4">
            <Link href="/auth/login">
              <Button variant="ghost">Entrar</Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button className="gradient-primary text-primary-foreground glow-primary">
                Começar grátis
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32">
        <div className="mx-auto max-w-7xl px-4 text-center md:px-8">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
            <Star className="h-4 w-4" />
            Transforme disciplina em resultados
          </div>

          {/* Headline */}
          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
            Seu{" "}
            <span className="text-glow-primary bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Sistema Operacional
            </span>{" "}
            de Vida Pessoal
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Unifique finanças, tarefas, hábitos e agenda em um único lugar.
            Acompanhe seus streaks, alcance suas metas e maximize sua produtividade.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/auth/sign-up">
              <Button
                size="lg"
                className="h-14 px-8 text-lg gradient-primary text-primary-foreground glow-primary"
              >
                Começar gratuitamente
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg">
                Ver funcionalidades
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { value: "5+", label: "Módulos integrados" },
              { value: "100%", label: "Sincronizado" },
              { value: "24/7", label: "IA Assistente" },
              { value: "Free", label: "Para começar" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-primary md:text-4xl">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">
              Tudo que você precisa em um só lugar
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              5 módulos poderosos para organizar sua vida pessoal e profissional.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
                >
                  <div
                    className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${feature.bgColor}`}
                  >
                    <Icon className={`h-7 w-7 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}

            {/* Extra card - CTA */}
            <div className="flex items-center justify-center rounded-2xl border border-dashed border-primary/50 bg-primary/5 p-8">
              <div className="text-center">
                <p className="text-lg font-medium text-foreground">
                  Pronto para começar?
                </p>
                <Link href="/auth/sign-up">
                  <Button className="mt-4 gradient-primary text-primary-foreground">
                    Criar conta grátis
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border py-20">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-8">
          <div className="rounded-3xl border border-border bg-card p-8 md:p-12">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl gradient-primary glow-primary">
              <Zap className="h-8 w-8 text-primary-foreground" />
            </div>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">
              Comece sua jornada hoje
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Junte-se a milhares de pessoas que já transformaram sua rotina com o
              DisciplineOS.
            </p>
            <Link href="/auth/sign-up">
              <Button
                size="lg"
                className="mt-8 h-14 px-8 text-lg gradient-primary text-primary-foreground glow-primary"
              >
                Criar conta gratuitamente
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
                <Zap className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground">DisciplineOS</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} DisciplineOS. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
