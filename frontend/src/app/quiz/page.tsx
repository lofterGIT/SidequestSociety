import { client } from '@/sanity/client'
import { quizDataQuery } from '@/sanity/queries'
import { QuizClient } from './QuizClient'

export const dynamic = 'force-dynamic'

export default async function QuizPage() {
  const data = await client.fetch(quizDataQuery)

  return <QuizClient fragen={data.fragen ?? []} cards={data.cards ?? []} />
}
