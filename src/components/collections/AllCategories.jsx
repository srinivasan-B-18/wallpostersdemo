
'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi'
import { useAppProvider } from '@/context/AppContext'

const AllCategories = () => {
  const { categories = [], loading } = useAppProvider()
  const sliderRef = useRef(null)

  const scroll = (direction) => {
    if (!sliderRef.current) return

    sliderRef.current.scrollBy({
      left:
        direction === 'next'
          ? sliderRef.current.clientWidth * 0.75
          : -sliderRef.current.clientWidth * 0.75,
      behavior: 'smooth',
    })
  }

  return (
    <section className="overflow-hidden bg-background px-5 py-20 sm:px-10 lg:px-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-red">
              <span className="h-px w-9 bg-red" />
              Explore The Universe
            </span>

            <h2 className="mt-5 font-bebas text-6xl leading-[0.9] text-green sm:text-7xl lg:text-8xl">
              FIND YOUR
              <br />
              <span className="text-red">FAVOURITE WORLD.</span>
            </h2>
          </div>

          <div className="flex items-end justify-between gap-6 sm:flex-col sm:items-end">
            <p className="max-w-xs text-sm leading-7 text-green/60">
              From legendary movie moments to anime icons, discover posters
              that bring your passion to life.
            </p>

            <div className="flex gap-2">
              <button
                onClick={() => scroll('prev')}
                aria-label="Previous categories"
                className="flex h-11 w-11 items-center justify-center border border-green/30 text-green transition-all hover:bg-green hover:text-cream"
              >
                <FiChevronLeft size={21} />
              </button>

              <button
                onClick={() => scroll('next')}
                aria-label="Next categories"
                className="flex h-11 w-11 items-center justify-center border border-green/30 text-green transition-all hover:bg-green hover:text-cream"
              >
                <FiChevronRight size={21} />
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="aspect-[4/5] animate-pulse bg-green/10"
              />
            ))}
          </div>
        ) : categories.length > 0 ? (
          <div
            ref={sliderRef}
            className="scrollbar-hide flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-5 sm:gap-5 lg:gap-6"
          >
            {categories.map((category, index) => (
              <motion.div
                key={category.id || category.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
                className="w-[72%] shrink-0 snap-start sm:w-[42%] md:w-[31%] lg:w-[24%]"
              >
                <Link
                  href={`/shop/category/${encodeURIComponent(category.name)}`}
                  className="group relative block overflow-hidden bg-green"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    {category.image ? (
                      <img
                        src={category?.image}
                        alt={category.name || 'Category'}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-sm text-white/50">
                        Image unavailable
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent transition-all duration-500 group-hover:from-black/95" />

                    <span className="absolute left-4 top-4 font-bebas text-base tracking-widest text-white/80 sm:left-6 sm:top-6">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/50 text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-cream group-hover:text-green sm:right-6 sm:top-6">
                      <FiArrowUpRight size={18} />
                    </span>

                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <h3 className="font-bebas text-3xl leading-none tracking-wide text-white sm:text-4xl">
                        {category.name}
                      </h3>

                      <div className="mt-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70 transition-all duration-300 group-hover:gap-4 sm:text-xs">
                        Explore Collection
                        <FiArrowUpRight size={14} />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center text-sm text-green/50">
            No categories available yet.
          </div>
        )}

        <div className="mt-8 flex flex-col items-center justify-between gap-5 border-t border-green/15 pt-7 sm:flex-row">
          <p className="text-xs uppercase tracking-widest text-green/50">
            Swipe to explore all categories
          </p>

          <Link
            href="/shop"
            className="inline-flex items-center gap-4 border border-green px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-green transition-all duration-300 hover:bg-green hover:text-cream"
          >
            Explore All Posters
            <FiArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default AllCategories
