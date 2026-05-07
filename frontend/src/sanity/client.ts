import { createClient } from 'next-sanity'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'

if (!projectId) {
  console.warn(
    '[Sanity] NEXT_PUBLIC_SANITY_PROJECT_ID ist nicht gesetzt. ' +
    'Kopiere .env.local.example zu .env.local und trage deine Sanity Project ID ein.'
  )
}

export const client = createClient({
  projectId: projectId ?? 'placeholder',
  dataset,
  apiVersion: '2024-01-01',
  useCdn: process.env.NODE_ENV === 'production',
})
