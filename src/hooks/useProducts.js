import { useEffect, useState } from 'react'
import { getProducts, getProductById } from '../api/productsApi'

export default function useProducts(productId) {
  const [reloadKey, setReloadKey] = useState(0)
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    async function load() {
      try {
        const data = productId === undefined
          ? await getProducts({ signal })
          : await getProductById(productId, { signal })
        if (!signal.aborted) setResult({ productId, reloadKey, data })
      } catch (error) {
        if (signal.aborted || error.name === 'AbortError') return
        setResult({ productId, reloadKey, error: 'Не удалось загрузить данные о турах.' })
      }
    }

    load()
    return () => controller.abort()
  }, [productId, reloadKey])

  // При смене тура или повторном запросе предыдущий результат больше не актуален.
  const isLoading = result?.productId !== productId || result?.reloadKey !== reloadKey
  return {
    isLoading,
    data: isLoading ? undefined : result.data,
    error: isLoading ? undefined : result.error,
    retry: () => setReloadKey(key => key + 1),
  }
}
