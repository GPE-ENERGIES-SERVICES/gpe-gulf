import type { Metadata } from 'next'
import InternationalClient from './InternationalClient'

export const metadata: Metadata = {
  title: "À l'international",
  description: "GPE Gulf Energy Solutions accompagne des projets d'envergure en Arabie saoudite, aux Émirats et à l'international, en apportant son expertise technique sur chaque continent.",
}

export default function InternationalPage() {
  return <InternationalClient />
}
