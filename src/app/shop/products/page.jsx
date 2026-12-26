
'use client'

import { useMemo, useState } from 'react'
import { FiShoppingBag } from 'react-icons/fi'
import { useAppProvider } from '@/context/AppContext'
import PosterFilters from '@/components/poster/PosterFilters'
import Poster from '@/components/poster/Poster'

const ShopPage = () => {
  const {
    posters = [],
    categories = [],
    productsList = [],
  } = useAppProvider()

  const [selectedCategory, setSelectedCategory] = useState('All')

  const products = posters.length > 0 ? posters : productsList

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return products

    return products.filter(
      (poster) =>
        poster.category === selectedCategory ||
        poster.categorySlug === selectedCategory
    )
  }, [products, selectedCategory])

  return (
    <main className="min-h-screen bg-[#faf9f6] px-4 pb-20 pt-28 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="text-xs font-bold uppercase tracking-[4px] text-[#c16b4c]">
            Find Your Inspiration
          </p>

          <h1 className="mt-4 font-bebas text-5xl text-[#173f35] sm:text-7xl">
            Explore Our Collection
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
            Discover premium wall posters designed to bring your
            favourite sports, icons and unforgettable moments to life.
          </p>
        </div>

        <div className="mb-8 flex flex-col gap-5 border-y border-[#173f35]/10 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-500">
            Showing{' '}
            <span className="font-bold text-[#173f35]">
              {filteredProducts.length}
            </span>{' '}
            {filteredProducts.length === 1 ? 'poster' : 'posters'}
          </p>

          <PosterFilters
            category={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((poster) => (
              <Poster key={poster.id} poster={poster} />
            ))}
          </div>
        ) : (
          <div className="flex min-h-[350px] flex-col items-center justify-center text-center">
            <FiShoppingBag
              size={40}
              className="text-[#173f35]/40"
            />

            <h2 className="mt-5 font-bebas text-3xl text-[#173f35]">
              No Posters Found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              No posters are available in this category.
            </p>

            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="mt-6 bg-[#173f35] px-6 py-3 text-xs font-bold uppercase tracking-[2px] text-white transition hover:bg-[#24594a]"
            >
              View All Posters
            </button>
          </div>
        )}
      </div>
    </main>
  )
}

export default ShopPage
