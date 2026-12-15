import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function RequestPasswordReset() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/admin/nova-senha`,
    })

    setLoading(false)

    if (error) {
      setMessage(error.message)
      return
    }

    setMessage(
      'Se o endereço estiver cadastrado, você receberá um e-mail com as instruções para redefinir sua senha.'
    )
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-5 rounded-2xl bg-white p-8 shadow-sm"
      >
        <h1 className="text-3xl font-serif">Recuperar senha</h1>

        <p>Informe o e-mail utilizado no acesso administrativo.</p>

        <input
          type="email"
          placeholder="Seu e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full rounded-lg border p-3"
        />

        {message && <p role="status">{message}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-[#718FA1] p-3 text-white disabled:opacity-50"
        >
          {loading ? 'Enviando...' : 'Enviar link de recuperação'}
        </button>

        <Link to="/admin" className="block text-center underline">
          Voltar ao login
        </Link>
      </form>
    </main>
  )
}
