import { useState } from 'react'
import { Feed, type FeedFilter } from '@/features/landing/Feed'
import { Hero } from '@/features/landing/Hero'
import { Sidebar } from '@/features/landing/Sidebar'
import { useEdition } from '@/features/landing/useEdition'

export default function LandingPage() {
  const edition = useEdition()
  const [filter, setFilter] = useState<FeedFilter>(null)

  return (
    <>
      <Hero />
      <div className="mx-auto grid max-w-[84rem] grid-cols-1 gap-x-16 px-5 pb-20 sm:px-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="mx-auto w-full max-w-[42.5rem]">
          <Feed items={edition.feed} topics={edition.topics} filter={filter} onFilter={setFilter} />
        </div>
        <div className="lg:sticky lg:top-[4.5rem] lg:self-start">
          <Sidebar picks={edition.picks} topics={edition.topics} filter={filter} onFilter={setFilter} />
        </div>
      </div>
    </>
  )
}
