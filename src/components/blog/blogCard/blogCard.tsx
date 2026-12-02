import React from 'react'
import { NavLink } from 'react-router-dom'
import type { BlogArticleSummary } from '../../../models/blog'
import { formatBlogDate } from '../../../utils/blogApi'
import './blogCard.css'
import './blogCard.mobile.css'

type BlogCardProps = {
  article: BlogArticleSummary
  variant?: 'default' | 'featured'
}

export const BlogCard: React.FC<BlogCardProps> = ({ article, variant = 'default' }) => {
  const articlePath = `/blog/${article.slug}`
  const date = formatBlogDate(article.publishedAt)
  const isFeatured = variant === 'featured'

  return (
    <article className={`blog-card ${isFeatured ? 'blog-card--featured' : ''} fade-in`}>
      <NavLink to={articlePath} className="blog-card__media" tabIndex={-1} aria-hidden="true">
        {article.coverImage ? (
          <img
            src={article.coverImage}
            alt={article.title}
            className="blog-card__image"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span className="blog-card__placeholder" />
        )}
        {article.status === 'featured' && <span className="blog-card__badge">Destacado</span>}
      </NavLink>

      <div className="blog-card__info">
        {isFeatured && (
          <p className="blog-card__feature">
            <span className="blog-card__feature-line" aria-hidden="true" />
            Lo más reciente
          </p>
        )}
        <p className="blog-card__meta">
          {date && <time dateTime={article.publishedAt ?? undefined}>{date}</time>}
          {date && ' · '}
          {article.author}
        </p>
        <h2 className="blog-card__title">
          <NavLink to={articlePath}>{article.title}</NavLink>
        </h2>
        {article.excerpt && <p className="blog-card__excerpt">{article.excerpt}</p>}
        <NavLink to={articlePath} className="blog-card__action">
          Leer artículo
          <span aria-hidden="true">→</span>
        </NavLink>
      </div>
    </article>
  )
}
