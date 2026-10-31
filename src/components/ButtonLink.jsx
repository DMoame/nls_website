import { Link } from 'react-router-dom'

export default function ButtonLink({
  to,
  href,
  children,
  variant = 'primary',
  size,
  className = '',
}) {
  const classes = `btn btn--${variant}${size ? ` btn--${size}` : ''} ${className}`.trim()
  const content = (
    <>
      {children}
      <span className="btn__arrow" aria-hidden="true">
        →
      </span>
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    )
  }

  return (
    <a href={href} className={classes}>
      {content}
    </a>
  )
}
