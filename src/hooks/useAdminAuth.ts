import { useCallback, useEffect, useState } from 'react'
import type { User } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'

interface AdminAuthState {
  user: User | null
  isAdmin: boolean
  loading: boolean
  error: string | null
}

export function useAdminAuth() {
  const [state, setState] = useState<AdminAuthState>({
    user: null,
    isAdmin: false,
    loading: true,
    error: null,
  })

  const verifyAdmin = useCallback(async (user: User | null) => {
    if (!user) {
      setState({
        user: null,
        isAdmin: false,
        loading: false,
        error: null,
      })
      return
    }

    const { data, error } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', user.id)
      .maybeSingle()

    if (error) {
      setState({
        user,
        isAdmin: false,
        loading: false,
        error: 'Não foi possível verificar suas permissões.',
      })
      return
    }

    setState({
      user,
      isAdmin: Boolean(data),
      loading: false,
      error: null,
    })
  }, [])

  useEffect(() => {
    let active = true

    const initialize = async () => {
      const { data, error } = await supabase.auth.getSession()

      if (!active) return

      if (error) {
        setState({
          user: null,
          isAdmin: false,
          loading: false,
          error: 'Não foi possível recuperar sua sessão.',
        })
        return
      }

      await verifyAdmin(data.session?.user ?? null)
    }

    void initialize()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return

      const user = session?.user ?? null

      if (!user) {
        setState({
          user: null,
          isAdmin: false,
          loading: false,
          error: null,
        })
        return
      }

      setState((current) => ({
        ...current,
        user,
        loading: true,
      }))

      queueMicrotask(() => {
        if (active) void verifyAdmin(user)
      })
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [verifyAdmin])

  const signIn = useCallback(async (email: string, password: string) => {
    setState((current) => ({
      ...current,
      loading: true,
      error: null,
    }))

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setState((current) => ({
        ...current,
        loading: false,
        error: 'E-mail ou senha inválidos.',
      }))
      return false
    }

    const { data: admin, error: adminError } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', data.user.id)
      .maybeSingle()

    if (adminError || !admin) {
      await supabase.auth.signOut()

      setState({
        user: null,
        isAdmin: false,
        loading: false,
        error: adminError
          ? 'Não foi possível verificar suas permissões.'
          : 'Esta conta não tem acesso administrativo.',
      })

      return false
    }

    setState({
      user: data.user,
      isAdmin: true,
      loading: false,
      error: null,
    })

    return true
  }, [])

  const signOut = useCallback(async () => {
    const { error } = await supabase.auth.signOut()

    if (error) {
      setState((current) => ({
        ...current,
        error: 'Não foi possível encerrar a sessão.',
      }))
    }
  }, [])

  return {
    ...state,
    signIn,
    signOut,
  }
}
