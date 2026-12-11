import Link from 'next/link'

export default function Pagination({
  current,
  totalPages,
  query
}: {
  current: number
  totalPages: number
  query: string
}) {
  const start = Math.max(1, Math.min(current - 4, totalPages - 9))
  const numbers = Array.from(
    { length: Math.min(10, totalPages) },
    (_, i) => start + i
  )

  function pageHref(n: number) {
    return query
      ? `/stores?q=${encodeURIComponent(query)}&page=${n}`
      : `/stores?page=${n}`
  }

  return (
    <nav className="flex gap-4">
      {current > 1 && <Link href={pageHref(current - 1)}>이전</Link>}
      {numbers.map(n =>
        n === current ? (
          <strong key={n}>{n}</strong>
        ) : (
          <Link
            key={n}
            href={pageHref(n)}>
            {n}
          </Link>
        )
      )}
      {current < totalPages && <Link href={pageHref(current + 1)}>다음</Link>}
    </nav>
  )
}
