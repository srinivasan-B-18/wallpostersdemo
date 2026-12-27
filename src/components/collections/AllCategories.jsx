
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
          ? sliderRef.current.clientWidth * 0.8
          : -sliderRef.current.clientWidth * 0.8,
      behavior: 'smooth',
    })
  }

  return (
    <section className="relative overflow-hidden bg-background px-5 py-20 sm:px-10 lg:px-20 lg:py-28">
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full border border-green/5" />
      <div className="pointer-events-none absolute -right-28 top-32 h-72 w-72 rounded-full border border-green/5" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-end">
          <div>
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-red">
              <span className="h-px w-9 bg-red" />
              Explore The Universe
            </div>

            <h2 className="mt-6 font-bebas text-6xl leading-[0.88] text-green sm:text-7xl lg:text-8xl">
              YOUR WORLD.
              <br />
              <span className="text-red">YOUR WALLS.</span>
            </h2>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:pb-2">
            <p className="max-w-sm text-sm leading-7 text-green/60 sm:text-base">
              Discover collections inspired by the movies, games, sports and
              icons you love. Find something that makes your space yours.
            </p>

            <div className="flex items-center justify-between lg:justify-end lg:gap-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-green/40">
                Browse Collections
              </span>

              <div className="flex gap-2">
                <button
                  onClick={() => scroll('prev')}
                  aria-label="Previous categories"
                  className="flex h-12 w-12 items-center justify-center border border-green/25 text-green transition-all duration-300 hover:border-green hover:bg-green hover:text-cream"
                >
                  <FiChevronLeft size={20} />
                </button>

                <button
                  onClick={() => scroll('next')}
                  aria-label="Next categories"
                  className="flex h-12 w-12 items-center justify-center bg-green text-cream transition-all duration-300 hover:bg-red"
                >
                  <FiChevronRight size={20} />
                </button>
              </div>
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
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (index % 4) * 0.07 }}
                className="w-[78%] shrink-0 snap-start sm:w-[45%] md:w-[32%] lg:w-[24%]"
              >
                <Link
                  href={`/shop/products?category=${encodeURIComponent(category.name)}`}
                  className="group relative block overflow-hidden bg-green"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    {category.image ? (
                      <img
                        src={category.image}
                        alt={category.name || 'Category'}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-sm text-white/50">
                        Image unavailable
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/10 transition-all duration-500 group-hover:from-black/95" />

                    <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5 sm:p-6">
                      <span className="font-bebas text-xl tracking-widest text-white/80">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 group-hover:rotate-45 group-hover:border-cream group-hover:bg-cream group-hover:text-green">
                        <FiArrowUpRight size={19} />
                      </span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <div className="mb-3 h-px w-8 bg-red transition-all duration-500 group-hover:w-16" />

                      <h3 className="font-bebas text-3xl leading-none tracking-wide text-white sm:text-4xl">
                        {category.name}
                      </h3>

                      <div className="mt-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/65 transition-all duration-300 group-hover:gap-4 group-hover:text-white sm:text-xs">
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
          <div className="py-20 text-center text-sm text-green/50">
            No categories available yet.
          </div>
        )}

        <div className="mt-8 flex flex-col items-center justify-between gap-5 border-t border-green/15 pt-8 sm:flex-row">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-green">
              Find Your Collection
            </p>
            <p className="mt-2 text-xs text-green/45">
              A little personality goes a long way.
            </p>
          </div>

          <Link
            href="/shop/products"
            className="group inline-flex items-center gap-5 bg-green px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:bg-red"
          >
            Explore All Posters
            <FiArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default AllCategories
