
'use client'

import { useRef } from 'react'
import { useAppProvider } from '@/context/AppContext'
import { FiArrowUpRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import Poster from '../poster/Poster'

const TrendingPosters = () => {
  const { posters } = useAppProvider()
  const sliderRef = useRef(null)

  const scroll = (direction) => {
    if (!sliderRef.current) return

    sliderRef.current.scrollBy({
      left:
        direction === 'next'
          ? sliderRef.current.clientWidth * 0.8
          : -sliderRef.current.clientWidth * 0.8,
      behavior: 'smooth',
    })
  }

  return (
    <section className="overflow-hidden bg-white px-5 py-16 sm:px-8 md:px-12 lg:px-16 lg:py-24">
      <div className="mb-10 flex items-end justify-between gap-5">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[2px] w-8 bg-red" />
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-red sm:text-xs">
              The fan favourites
            </p>
          </div>

          <h2 className="font-bebas text-4xl leading-none text-green sm:text-5xl md:text-6xl">
            TRENDING <span className="text-red">POSTERS.</span>
          </h2>

          <p className="mt-3 max-w-md text-xs leading-relaxed text-gray-500 sm:text-sm">
            The posters everyone is talking about. Find your next wall favourite.
          </p>
        </div>

        <div className="flex shrink-0 gap-2">
          <button
            onClick={() => scroll('prev')}
            aria-label="Previous posters"
            className="flex h-10 w-10 items-center justify-center border border-green/20 text-green transition-all hover:border-green hover:bg-green hover:text-white sm:h-12 sm:w-12"
          >
            <FiChevronLeft size={20} />
          </button>

          <button
            onClick={() => scroll('next')}
            aria-label="Next posters"
            className="flex h-10 w-10 items-center justify-center border border-green/20 text-green transition-all hover:border-green hover:bg-green hover:text-white sm:h-12 sm:w-12"
          >
            <FiChevronRight size={20} />
          </button>
        </div>
      </div>

      <div
        ref={sliderRef}
        className="scrollbar-hide flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-5 sm:gap-5 lg:gap-6"
      >
        {posters.map((poster) => (
          <div
            key={poster.id}
            className="w-[72%] shrink-0 snap-start sm:w-[42%] md:w-[31%] lg:w-[24%]"
          >
            <Poster poster={poster} />
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-green/10 pt-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-green/40">
          Explore your universe
        </p>

        <a
          href="/shop"
          className="group flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-green transition-colors hover:text-red"
        >
          View All Posters
          <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </a>
      </div>
    </section>
  )
}

export default TrendingPosters
