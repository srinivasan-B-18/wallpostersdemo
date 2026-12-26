
'use client'

import { useAppProvider } from '@/context/AppContext'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { FaIndianRupeeSign } from 'react-icons/fa6'

const PosterInfo = ({ id }) => {
  const { getPosterById, addToCart } = useAppProvider()

  const [poster, setPoster] = useState(null)
  const [size, setSize] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    const fetchPoster = async () => {
      try {
        setLoading(true)
        setPoster(null)
        setSize(null)

        const data = await getPosterById(id)

        if (active) {
          setPoster(data)

          if (data?.sizes?.length > 0) {
            setSize(data.sizes[0].size)
          }
        }
      } catch (error) {
        console.error('Error fetching poster:', error)

        if (active) {
          setPoster(null)
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    fetchPoster()

    return () => {
      active = false
    }
  }, [id])

  const selectedSize = poster?.sizes?.find(
    (item) => item.size === size
  )

  const price = Number(selectedSize?.price) || 0

  const handleAddToCart = () => {
    if (!poster || !selectedSize) return

    addToCart({
      ...poster,
      selectedSize: selectedSize.size,
      price: Number(selectedSize.price),
      quantity: 1,
    })
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#faf9f6]">
        <p className="text-sm text-gray-500">Loading poster...</p>
      </div>
    )
  }

  if (!poster) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#faf9f6]">
        <p className="text-gray-500">Poster not found</p>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-[#faf9f6] px-4 py-12 md:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">

        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-white">
          {poster.images ? (
            <Image
              src={poster.images}
              alt={poster.name || 'Poster'}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-5"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-gray-400">
              Image unavailable
            </div>
          )}
        </div>

        <div className="flex flex-col gap-6">

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#FF6538]">
              {poster.category}
            </p>

            <h1 className="font-bebas text-4xl uppercase tracking-wide text-[#202020] md:text-5xl">
              {poster.name}
            </h1>

            <div className="mt-4 h-1 w-16 rounded-full bg-[#FF6538]" />
          </div>

          <p className="flex items-center gap-1 text-3xl font-bold text-[#202020]">
            <FaIndianRupeeSign />
            {price.toLocaleString('en-IN')}
          </p>

          <p className="text-sm leading-7 text-gray-500">
            {poster.description}
          </p>

          <div className="border-t border-black/10 pt-6">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#202020]">
              Select Size
            </h3>

            <div className="flex flex-wrap gap-3">
              {poster.sizes?.map((item, index) => (
                <button
                  type="button"
                  key={index}
                  onClick={() => setSize(item.size)}
                  className={`rounded-md border px-5 py-3 text-sm font-semibold transition ${
                    size === item.size
                      ? 'border-[#FF6538] bg-[#FF6538] text-white'
                      : 'border-black/15 bg-white text-[#202020] hover:border-[#FF6538]'
                  }`}
                >
                  {item.size}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-black/10 pt-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">
                Selected Size
              </span>

              <span className="text-sm font-semibold text-[#202020]">
                {size || 'Not selected'}
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-sm text-gray-500">
                Price
              </span>

              <span className="flex items-center gap-1 text-xl font-bold text-[#202020]">
                <FaIndianRupeeSign />
                {price.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled={!selectedSize}
            onClick={handleAddToCart}
            className="w-full rounded-md bg-[#FF6538] px-6 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#e94e25] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Add To Cart
          </button>

        </div>
      </div>
    </main>
  )
}

export default PosterInfo
