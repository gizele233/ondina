
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function UpdatePassword() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [validSession, setValidSession] = useState(false)
  const [checkingSession, setCheckingSession] = useState(true)

  const navigate = useNavigate()

  useEffect(() => {
    let active = true

    async function checkSession() {
      const { data, error } = await supabase.auth.getSession()

      if (!active) return

      setValidSession(!error && !!data.session)
      setCheckingSession(false)
    }

    void checkSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY' && session) {
        setValidSession(true)
        setCheckingSession(false)
      }
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setMessage('')

    if (password.length < 6) {
      setMessage('A senha deve ter pelo menos 6 caracteres.')
      return
    }

    if (password !== confirmPassword) {
      setMessage('As senhas não coincidem.')
      return
    }

    setLoading(true)

    const { error } = await supabase.auth.updateUser({ password })

    setLoading(false)

    if (error) {
      setMessage(error.message)
      return
    }

    await supabase.auth.signOut()
    navigate('/admin', {
      state: { message: 'Senha atualizada com sucesso. Faça login.' },
    })
  }

  if (checkingSession) {
    return <main className="p-8 text-center">Verificando link...</main>
  }

  if (!validSession) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-4 p-6">
        <h1 className="text-3xl font-serif">Link inválido ou expirado</h1>
        <p>Solicite um novo link para redefinir sua senha.</p>
        <Link to="/admin/recuperar-senha" className="underline">
          Solicitar novo link
        </Link>
      </main>
    )
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-5 rounded-2xl bg-white p-8 shadow-sm"
      >
        <h1 className="text-3xl font-serif">Nova senha</h1>

        <p>Cadastre uma nova senha para acessar o painel da Ondina.</p>

        <input
          type="password"
          placeholder="Nova senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full rounded-lg border p-3"
        />

        <input
          type="password"
          placeholder="Confirme a nova senha"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          className="w-full rounded-lg border p-3"
        />

        {message && <p role="alert">{message}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-[#718FA1] p-3 text-white disabled:opacity-50"
        >
          {loading ? 'Atualizando...' : 'Atualizar senha'}
        </button>

        <Link to="/admin" className="block text-center underline">
          Voltar ao login
        </Link>
      </form>
    </main>
  )
}
