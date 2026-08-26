import Link from "next/link"
import { LoginForm } from "@/components/auth/login-form"
import { AuthShell } from "@/components/auth/auth-shell"

export default function LoginPage() {
  return (
    <AuthShell
      title="Entrar"
      subtitle="Acesse o dashboard do seu casamento."
      footer={
        <>
          Ainda não tem conta?{" "}
          <Link href="/register" className="text-foreground underline-offset-4 hover:underline">
            Criar meu site
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthShell>
  )
}
