import { useEffect, useState } from 'react'
import type { BlogArticleSummary } from '../models/blog'
import { fetchBlogArticles } from '../utils/blogApi'

type LatestBlogArticlesStatus = 'loading' | 'ready' | 'error'

/**
 * Carga los últimos artículos publicados para la sección de inicio.
 */
export const useLatestBlogArticles = (limit = 4) => {
  const [articles, setArticles] = useState<BlogArticleSummary[]>([])
  const [status, setStatus] = useState<LatestBlogArticlesStatus>('loading')

  useEffect(() => {
    const controller = new AbortController()

    fetchBlogArticles(null, controller.signal, limit)
      .then(({ data }) => {
        setArticles(data)
        setStatus('ready')
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus('error')
      })

    return () => controller.abort()
  }, [limit])

  return { articles, status }
}
