// Een eenvoudige PDF maken in de browser, zonder package. Er zijn geen echte
// bestanden (mock data), maar 'Downloaden' moet wel iets doen: anders is het
// een false affordance (→ les Affordances). De PDF bevat de titel en een paar
// regels tekst. Een PDF is tekst met een inhoudstabel (xref) die per object
// zegt op welke byte het begint: die posities rekenen we hier zelf uit.

/** PDF-tekst: enkel Latin-1, haakjes en backslash krijgen een escape */
function pdfText(text: string) {
  return text
    .replace(/[–—]/g, '-')
    .replace(/[^\x20-\xff]/g, '?')
    .replace(/([\\()])/g, '\\$1')
}

function buildPdf(title: string, lines: string[]) {
  const content = [
    'BT',
    '/F1 20 Tf 56 770 Td',
    `(${pdfText(title)}) Tj`,
    '/F1 11 Tf 0 -32 Td 16 TL',
    ...lines.map(line => `(${pdfText(line)}) '`),
    'ET',
  ].join('\n')

  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
  ]

  let pdf = '%PDF-1.4\n'
  const offsets = objects.map((object, index) => {
    const offset = pdf.length
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`
    return offset
  })
  const xrefStart = pdf.length
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
  pdf += offsets
    .map(offset => `${String(offset).padStart(10, '0')} 00000 n \n`)
    .join('')
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`

  // Eén teken = één byte (Latin-1), zodat de posities in de xref kloppen
  return Uint8Array.from(pdf, character => character.charCodeAt(0) & 0xff)
}

/** Maakt de PDF en laat de browser hem downloaden */
export function downloadPdf(fileName: string, title: string, lines: string[]) {
  const blob = new Blob([buildPdf(title, lines)], { type: 'application/pdf' })
  const url = URL.createObjectURL(blob)
  // Een tijdelijke link buiten de pagina: niet in de DOM van React
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
  // Pas vrijgeven als de download vertrokken is
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
