import Link from "next/link";
import { Zap, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SignUpSuccessPage() {
  return (
    <div className="flex min-h-screen items-center justify-center gradient-mesh p-4">
      <div className="w-full max-w-md text-center">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl gradient-primary glow-primary animate-float">
            <Mail className="h-10 w-10 text-primary-foreground" />
          </div>
        </div>

        {/* Content */}
        <div className="glass rounded-2xl p-8">
          <h1 className="mb-4 text-2xl font-bold text-foreground">
            Verifique seu email
          </h1>
          <p className="mb-6 text-muted-foreground">
            Enviamos um link de confirmação para o seu email. Clique no link para
            ativar sua conta e começar a usar o DisciplineOS.
          </p>

          <div className="mb-6 rounded-lg bg-primary/10 p-4">
            <p className="text-sm text-primary">
              Não recebeu o email? Verifique sua pasta de spam ou aguarde alguns
              minutos.
            </p>
          </div>

          <Link href="/auth/login">
            <Button className="w-full gradient-primary text-primary-foreground glow-primary">
              Ir para login
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>

        {/* Back to home */}
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <Zap className="h-4 w-4" />
          Voltar ao início
        </Link>
      </div>
    </div>
  );
}
