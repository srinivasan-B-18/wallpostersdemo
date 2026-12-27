
'use client'

import Poster from '@/components/poster/Poster'
import PosterFilters from '@/components/poster/PosterFilters'
import { useAppProvider } from '@/context/AppContext'
import { useRouter, useSearchParams } from 'next/navigation'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { FiChevronLeft, FiChevronRight, FiSearch } from 'react-icons/fi'

const ITEMS_PER_PAGE = 3

const ProductsContent = () => {
  const { categories = [], posters = [] } = useAppProvider()
  const router = useRouter()
  const searchParams = useSearchParams()

  const selectedCategory = searchParams.get('category') || 'all'
  const currentSearch = searchParams.get('search') || ''
  const currentPage = Math.max(1, Number(searchParams.get('page')) || 1)

  const [search, setSearch] = useState(currentSearch)
  const debounceRef = useRef(null)

  useEffect(() => {
    setSearch(currentSearch)
  }, [currentSearch])

  useEffect(() => {
    if (search.trim() === currentSearch.trim()) return

    debounceRef.current = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString())

      if (search.trim()) {
        params.set('search', search.trim())
      } else {
        params.delete('search')
      }

      params.delete('page')

      const query = params.toString()

      router.replace(query ? `?${query}` : '/shop/products', {
        scroll: false,
      })
    }, 400)

    return () => clearTimeout(debounceRef.current)
  }, [search, currentSearch, router, searchParams])

  const updateCategory = (category) => {
    const params = new URLSearchParams(searchParams.toString())

    if (category === 'all') {
      params.delete('category')
    } else {
      params.set('category', category)
    }

    params.delete('page')

    const query = params.toString()

    router.push(query ? `?${query}` : '/shop/products', {
      scroll: false,
    })
  }

  const filteredPosters = useMemo(() => {
    const searchValue = currentSearch.trim().toLowerCase()

    return posters.filter((poster) => {
      const matchesCategory =
        selectedCategory === 'all' ||
        poster.category?.toLowerCase() === selectedCategory.toLowerCase()

      const matchesSearch =
        !searchValue ||
        poster.name?.toLowerCase().includes(searchValue)

      return matchesCategory && matchesSearch
    })
  }, [posters, selectedCategory, currentSearch])

  const totalPages = Math.ceil(filteredPosters.length / ITEMS_PER_PAGE)
  const safePage = Math.min(currentPage, Math.max(totalPages, 1))

  useEffect(() => {
    if (currentPage !== safePage) {
      const params = new URLSearchParams(searchParams.toString())

      if (safePage <= 1) {
        params.delete('page')
      } else {
        params.set('page', String(safePage))
      }

      const query = params.toString()

      router.replace(query ? `?${query}` : '/shop/products', {
        scroll: false,
      })
    }
  }, [currentPage, safePage, router, searchParams])

  const paginatedPosters = useMemo(() => {
    const startIndex = (safePage - 1) * ITEMS_PER_PAGE

    return filteredPosters.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE
    )
  }, [filteredPosters, safePage])

  const changePage = (page) => {
    if (page < 1 || page > totalPages || page === currentPage) return

    const params = new URLSearchParams(searchParams.toString())

    if (page === 1) {
      params.delete('page')
    } else {
      params.set('page', String(page))
    }

    const query = params.toString()

    router.push(query ? `?${query}` : '/shop/products', {
      scroll: false,
    })
  }

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  )

  return (
    <main className="min-h-screen bg-[#FAF9F6] pb-20">
      {/* <section className="px-4 pt-10 sm:px-8 lg:px-16">
        <div className="relative overflow-hidden rounded-2xl bg-[#171717] px-6 py-16 sm:px-12 lg:py-24">
          <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -right-10 -top-16 h-60 w-60 rounded-full border border-white/10" />

          <div className="relative z-10 max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#FF6538]">
              Poster Universe Collection
            </p>

            <h1 className="font-bebas text-5xl leading-[0.95] tracking-wide text-white sm:text-7xl lg:text-8xl">
              ART THAT
              <br />
              DEFINES YOU<span className="text-[#FF6538]">.</span>
            </h1>

            <p className="mt-6 max-w-md text-sm leading-7 text-white/60 sm:text-base">
              Discover posters that bring your personality, passion and
              favourite moments to life.
            </p>
          </div>

          <div className="absolute bottom-8 right-10 hidden text-[120px] font-black leading-none text-white/[0.04] lg:block">
            PU
          </div>
        </div>
      </section> */}

      <section className="px-4 pt-12 sm:px-8 lg:px-16">
        <div className="mb-8 flex flex-col justify-between gap-5 border-b border-black/10 pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#FF6538]">
              Find Your Style
            </p>

            <h2 className="font-bebas text-4xl tracking-wide text-[#171717] sm:text-5xl">
              Explore All Posters
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Browse our collection and find your perfect wall art.
            </p>
          </div>

          <div className="text-sm text-gray-500">
            Showing{' '}
            <span className="font-semibold text-[#171717]">
              {filteredPosters.length === 0
                ? 0
                : (safePage - 1) * ITEMS_PER_PAGE + 1}
              {' - '}
              {Math.min(safePage * ITEMS_PER_PAGE, filteredPosters.length)}
            </span>{' '}
            of{' '}
            <span className="font-semibold text-[#171717]">
              {filteredPosters.length}
            </span>{' '}
            posters
          </div>
        </div>

        <PosterFilters
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={updateCategory}
          search={search}
          setSearch={setSearch}
        />

        <div className="mt-8">
          {paginatedPosters.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {paginatedPosters.map((poster) => (
                <Poster key={poster.id} poster={poster} />
              ))}
            </div>
          ) : (
            <div className="flex min-h-[350px] flex-col items-center justify-center rounded-xl border border-dashed border-black/15 bg-white px-5 text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#FF6538]/10">
                <FiSearch className="text-2xl text-[#FF6538]" />
              </div>

              <h3 className="font-bebas text-3xl tracking-wide text-[#171717]">
                No Posters Found
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                We couldn't find any posters matching your search. Try
                another keyword or select a different category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch('')
                  router.push('/shop/products', { scroll: false })
                }}
                className="mt-6 bg-[#171717] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#FF6538]"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

        {totalPages > 1 && (
          <div className="mt-14 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => changePage(currentPage - 1)}
              disabled={safePage === 1}
              className="flex h-11 w-11 items-center justify-center border border-black/10 bg-white text-[#171717] transition hover:border-[#FF6538] hover:text-[#FF6538] disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Previous page"
            >
              <FiChevronLeft size={18} />
            </button>

            {pageNumbers.map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => changePage(page)}
                aria-current={safePage === page ? 'page' : undefined}
                className={`h-11 min-w-11 border px-4 text-sm font-semibold transition ${
                  safePage === page
                    ? 'border-[#FF6538] bg-[#FF6538] text-white'
                    : 'border-black/10 bg-white text-[#171717] hover:border-[#FF6538] hover:text-[#FF6538]'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              onClick={() => changePage(currentPage + 1)}
              disabled={safePage === totalPages}
              className="flex h-11 w-11 items-center justify-center border border-black/10 bg-white text-[#171717] transition hover:border-[#FF6538] hover:text-[#FF6538] disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Next page"
            >
              <FiChevronRight size={18} />
            </button>
          </div>
        )}
      </section>
    </main>
  )
}

export default ProductsContent
