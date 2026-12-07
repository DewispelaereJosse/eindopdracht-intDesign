import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router'

interface FocusHeadingProps {
  level?: 1 | 2
  className?: string
  id?: string
  children: ReactNode
}

/**
 * Een paginawissel in een SPA verplaatst de focus niet, dus een screenreader
 * merkt niets (→ les Routing / Accessibility). Deze heading krijgt de focus
 * zodra hij na een navigatie verschijnt, maar niet bij de eerste keer laden.
 * React Router geeft de allereerste locatie de key "default".
 */
export function FocusHeading({
  level = 1,
  className,
  id,
  children,
}: FocusHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null)
  const { key } = useLocation()
  // De key van het moment dat deze heading verscheen (verandert daarna niet)
  const [keyAtMount] = useState(key)

  useEffect(() => {
    if (keyAtMount !== 'default') ref.current?.focus()
  }, [keyAtMount])

  const Tag = level === 1 ? 'h1' : 'h2'
  return (
    <Tag ref={ref} id={id} tabIndex={-1} className={className}>
      {children}
    </Tag>
  )
}
