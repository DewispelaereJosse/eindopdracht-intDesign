import './DetailList.css'

interface DetailListProps {
  rows: { label: string; value: string }[]
}

/**
 * Figma: rijen in 'Mijn gegevens' en 'Mijn voorkeuren'. Een <dl> is de
 * native lijst voor label + waarde. Een <div> rond dt + dd mag in HTML.
 */
export function DetailList({ rows }: DetailListProps) {
  return (
    <dl className="c-detail-list">
      {rows.map(row => (
        <div key={row.label} className="c-detail-list__row">
          <dt>{row.label}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}
