import { client } from '@/sanity/client'
import { cardBySlugQuery, allCardsQuery } from '@/sanity/queries'
import { QuestSystemV2 } from '@/components/QuestSystemV2'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'

export const dynamic = 'force-dynamic'

interface Props {
  params: Promise<{ slug: string }>
}

export default async function CardQuestsPage({ params }: Props) {
  const { slug } = await params
  const [card, allCards] = await Promise.all([
    client.fetch(cardBySlugQuery, { slug }),
    client.fetch(allCardsQuery),
  ])
  if (!card) notFound()

  return (
    <article className="max-w-4xl mx-auto px-5 sm:px-6 py-10 sm:py-12">

      {/* Back-Link */}
      <Link
        href={`/cards/${slug}`}
        className="inline-flex items-center gap-2 text-sm text-[var(--foreground-subtle)] hover:text-[var(--accent)] transition-colors mb-10 sm:mb-12"
      >
        <ArrowLeft size={14} />
        Zurück zur Card-Übersicht
      </Link>

      {/* Header */}
      <header className="mb-10 sm:mb-12 max-w-3xl">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] mb-4 font-medium">
          Side Quest System
        </p>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-tight mb-4">
          {card.title}
        </h1>
        {card.einstieg && (
          <p className="text-[var(--foreground-muted)] text-base sm:text-lg leading-relaxed font-display italic">
            {card.einstieg}
          </p>
        )}
      </header>

      {/* Quest-System */}
      <QuestSystemV2
        cardSlug={slug}
        cardTitle={card.title}
        firstQuestType={card.firstQuestType}
        outcomeGroups={card.outcomeGroups}
        reflectionQuestions={card.reflectionQuestions}
        referenceExamples={card.referenceExamples}
        inspireMeRecommendation={card.inspireMeRecommendation}
        closingBridge={card.closingBridge}
        quests={card.quests}
        currentCardTags={card.matchTags ?? []}
        allCards={allCards}
      />
    </article>
  )
}
