import { useCallback, useEffect, useState } from 'react'
import type { Product } from '../types/product'
import { getProducts } from '../lib/products'

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refetch = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      const data = await getProducts()
      setProducts(data)
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Ocorreu um erro ao carregar os produtos.'

      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refetch()
  }, [refetch])

  return {
    products,
    loading,
    error,
    refetch,
  }
}