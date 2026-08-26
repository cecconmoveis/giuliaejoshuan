import Link from "next/link"
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form"
import { AuthShell } from "@/components/auth/auth-shell"

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Recuperar senha"
      subtitle="Enviaremos um link para o seu e-mail."
      footer={
        <>
          Lembrou a senha?{" "}
          <Link href="/login" className="text-foreground underline-offset-4 hover:underline">
            Voltar ao login
          </Link>
        </>
      }
    >
      <ForgotPasswordForm />
    </AuthShell>
  )
}
