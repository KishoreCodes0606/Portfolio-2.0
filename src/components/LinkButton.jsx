// Renders a real link when a URL exists, otherwise an honest disabled placeholder.
export default function LinkButton({ href, children, variant = '', ...props }) {
  const className = `btn ${variant}`
  if (!href) {
    return (
      <span className={`${className} is-pending`} title="Link not added yet" aria-disabled="true">
        {children}<span className="sr-only"> (link not added yet)</span>
      </span>
    )
  }
  const external = href.startsWith('http')
  return (
    <a className={className} href={href} {...(external && { target: '_blank', rel: 'noreferrer' })} {...props}>
      {children}
    </a>
  )
}
