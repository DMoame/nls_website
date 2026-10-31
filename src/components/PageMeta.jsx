import { useEffect } from 'react'

export default function PageMeta({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} – NLS Holding` : 'NLS Holding – Unternehmen. Menschen. Wirkung.'
    const meta = document.querySelector('meta[name="description"]')
    if (meta && description) meta.setAttribute('content', description)
  }, [title, description])

  return null
}
