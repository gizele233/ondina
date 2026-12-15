import { useState, type FormEvent } from 'react'
import { useAdminAuth } from '../hooks/useAdminAuth'
import { LogOut, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Admin() {
  const { user, isAdmin, loading, error, signIn, signOut } =
    useAdminAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)

    await signIn(email, password)

    setSubmitting(false)
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FAF8F5]">
        <p className="text-[#718FA1]">
          Verificando acesso...
        </p>
      </main>
    )
  }

  if (isAdmin && user) {
    return (
      <main className="min-h-screen bg-[#FAF8F5] p-6">
        <header className="mx-auto flex max-w-5xl items-center justify-between border-b border-[#EDE3D3] pb-6">
          <div>
            <h1 className="font-[Cormorant_Garamond] text-4xl text-[#718FA1]">
              ondina.
            </h1>
            <p className="text-xs tracking-[0.2em] text-[#81786D]">
              PAINEL ADMINISTRATIVO
            </p>
          </div>

          <button
            onClick={() => void signOut()}
            className="flex items-center gap-2 rounded-full border border-[#C2DBEB] px-4 py-2 text-sm text-[#718FA1] transition hover:bg-[#E2F0F5]"
          >
            <LogOut size={16} />
            Sair
          </button>
        </header>

        <section className="mx-auto max-w-5xl py-12">
          <p className="mb-2 text-sm text-[#81786D]">
            Bem-vinda ao painel
          </p>

          <h2 className="font-[Cormorant_Garamond] text-4xl text-[#718FA1]">
            Gerenciar a Ondina
          </h2>

          <p className="mt-3 text-sm text-[#81786D]">
            Acesso administrativo: {user.email}
          </p>

          <div className="mt-10 rounded-2xl border border-[#EDE3D3] bg-white p-8">
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-[#D4B984]" size={28} />

              <div>
                <h3 className="font-medium text-[#718FA1]">
                  Seu acesso está protegido
                </h3>

                <p className="mt-1 text-sm text-[#81786D]">
                  A autenticação e as permissões administrativas
                  foram configuradas.
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm text-[#81786D]">
              Na próxima etapa, vamos adicionar o cadastro,
              a edição e o gerenciamento das peças.
            </p>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAF8F5] px-4 py-12">
      <section className="w-full max-w-md rounded-3xl border border-[#EDE3D3] bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <h1 className="font-[Cormorant_Garamond] text-5xl text-[#718FA1]">
            ondina.
          </h1>

          <p className="mt-1 text-xs tracking-[0.25em] text-[#81786D]">
            JOIAS EM MIÇANGAS
          </p>

          <div className="mx-auto mt-6 h-px w-16 bg-[#D4B984]" />

          <h2 className="mt-6 font-[Cormorant_Garamond] text-3xl text-[#718FA1]">
            Área administrativa
          </h2>

          <p className="mt-2 text-sm text-[#81786D]">
            Entre para gerenciar suas peças.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm text-[#718FA1]"
            >
              E-mail
            </label>

            <input
              id="email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="seu@email.com"
              className="w-full rounded-xl border border-[#EDE3D3] bg-[#FAF8F5] px-4 py-3 text-sm text-[#718FA1] outline-none transition focus:border-[#C2DBEB]"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm text-[#718FA1]"
            >
              Senha
            </label>

            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Digite sua senha"
              className="w-full rounded-xl border border-[#EDE3D3] bg-[#FAF8F5] px-4 py-3 text-sm text-[#718FA1] outline-none transition focus:border-[#C2DBEB]"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-[#718FA1] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#5F7D90] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Entrando...' : 'Entrar'}
          </button>
          <Link
            to="/admin/recuperar-senha"
            className="block text-center text-sm underline"
            >
            Esqueci minha senha
          </Link>
        </form>

        <a
          href="/"
          className="mt-6 block text-center text-sm text-[#81786D] transition hover:text-[#718FA1]"
        >
          Voltar para a loja
        </a>
      </section>
    </main>
  )
}
