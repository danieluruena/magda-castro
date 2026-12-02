import React from 'react'
import { NavLink } from 'react-router-dom'
import { useScrollAnimation } from '../../../hooks/useScrollAnimation'
import { useLatestBlogArticles } from '../../../hooks/useLatestBlogArticles'
import { getImagePath } from '../../../utils/getBasePath'
import { BlogCard } from '../../blog/blogCard/blogCard'
import './latestWorks.css'
import './latestWorks.mobile.css'

export const LatestWorks: React.FC = () => {
  const { articles, status } = useLatestBlogArticles(4)
  useScrollAnimation(status)
  const latestWorksStyle = { backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), url('${getImagePath('fondo_oscuro.webp')}')` }

  return (
    <section className="latest-works" style={latestWorksStyle}>
      <div className="latest-works__header">
        <p className="latest-works__eyebrow fade-in">
          <span className="latest-works__eyebrow-line" aria-hidden="true" />
          Publicaciones recientes
        </p>
        <h2 className="section-title fade-in">Últimos artículos</h2>
        <p className="section-description fade-in">
          Textos sobre la obra, el proceso y aquello que queda cuando la pieza está terminada.
        </p>
      </div>

      {status === 'loading' && <p className="latest-works__state">Cargando artículos...</p>}

      {status === 'error' && (
        <p className="latest-works__state" role="alert">No se pudieron cargar los artículos. Inténtalo de nuevo más tarde.</p>
      )}

      {status === 'ready' && articles.length === 0 && (
        <p className="latest-works__state">Todavía no hay textos publicados.</p>
      )}

      {status === 'ready' && articles.length > 0 && (
        <>
          <div className="latest-works__featured">
            <BlogCard article={articles[0]} variant="featured" />
          </div>

          {articles.length > 1 && (
            <div className="latest-works__grid">
              {articles.slice(1).map((article) => (
                <BlogCard key={article.id} article={article} />
              ))}
            </div>
          )}

          <div className="latest-works__more">
            <NavLink to="/blog" className="main-btn">Ver todos los artículos</NavLink>
          </div>
        </>
      )}
    </section>
  )
}
