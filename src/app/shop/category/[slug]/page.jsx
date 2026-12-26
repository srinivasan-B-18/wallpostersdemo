
'use client'

import { useMemo, useState } from 'react'
import { useAppProvider } from '@/context/AppContext'
import PosterFilters from '@/components/poster/PosterFilters'
import Poster from '@/components/poster/Poster'

const Page = () => {
  const { categoriesList, productsList } = useAppProvider()

  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') {
      return productsList
    }

    return productsList.filter(
      (poster) =>
        poster.category?.toLowerCase() === selectedCategory.toLowerCase()
    )
  }, [productsList, selectedCategory])

  return (
    <main className="min-h-screen bg-white px-5 pb-20 pt-8 sm:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-red">
            Poster Universe / Collections
          </p>

          <h1 className="font-bebas text-5xl text-green sm:text-7xl">
            {selectedCategory === 'All'
              ? 'EXPLORE POSTERS'
              : `${selectedCategory} POSTERS`}
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Discover posters from your favourite collections.
          </p>
        </div>

        <PosterFilters
          category={categoriesList}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <div className="mt-8 flex items-center justify-between">
          <p className="text-xs uppercase tracking-wider text-green/50">
            {filteredProducts.length} Posters Found
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((poster) => (
              <Poster key={poster.id} poster={poster} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <h2 className="font-bebas text-3xl text-green">
              NO POSTERS FOUND
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              No posters are available in this collection yet.
            </p>

            <button
              onClick={() => setSelectedCategory('All')}
              className="mt-6 bg-green px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-red"
            >
              View All Posters
            </button>
          </div>
        )}

      </div>
    </main>
  )
}

export default Page
