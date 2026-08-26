import Link from "next/link"
import { RegisterForm } from "@/components/auth/register-form"
import { AuthShell } from "@/components/auth/auth-shell"

export default function RegisterPage() {
  return (
    <AuthShell
      title="Criar conta"
      subtitle="Comece o site do casal em poucos minutos."
      footer={
        <>
          Já tem conta?{" "}
          <Link href="/login" className="text-foreground underline-offset-4 hover:underline">
            Entrar
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthShell>
  )
}
