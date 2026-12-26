
'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiCheck,
  FiShoppingBag,
  FiShield,
  FiTruck,
} from 'react-icons/fi'
import { useAppProvider } from '@/context/AppContext'

const PosterInfo = ({ id }) => {
  const { getPosterById, addToCart } = useAppProvider()

  const [poster, setPoster] = useState(null)
  const [selectedSize, setSelectedSize] = useState(null)
  const [loading, setLoading] = useState(true)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    let active = true

    const fetchPoster = async () => {
      setLoading(true)

      try {
        const data = await getPosterById(id)

        if (!active) return

        setPoster(data)

        if (data?.sizes?.length) {
          const savedSize = localStorage.getItem(`poster-size-${id}`)

          const matchedSize = data.sizes.find(
            (item) => item.size === savedSize
          )

          setSelectedSize(matchedSize || data.sizes[0])
        } else {
          setSelectedSize(null)
        }
      } catch (error) {
        console.error('POSTER FETCH ERROR:', error)
        if (active) {
          setPoster(null)
          setSelectedSize(null)
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    fetchPoster()

    return () => {
      active = false
    }
  }, [id, getPosterById])

  const handleSizeChange = (size) => {
    setSelectedSize(size)
    localStorage.setItem(`poster-size-${id}`, size.size)
    setAdded(false)
  }

  const handleAddToCart = () => {
    if (!poster || !selectedSize || !poster.inStock) return

    addToCart(poster, selectedSize)
    setAdded(true)
  }

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#faf9f6]">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#173f35] border-t-transparent" />
      </div>
    )
  }

  if (!poster) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#faf9f6] px-5 text-center">
        <h2 className="font-bebas text-4xl text-[#173f35]">
          Poster Not Found
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          This poster may have been removed or is unavailable.
        </p>

        <Link
          href="/shop"
          className="mt-6 bg-[#173f35] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#24594a]"
        >
          Back to Shop
        </Link>
      </div>
    )
  }

  const image = Array.isArray(poster.images)
    ? poster.images[0]
    : poster.images || poster.image

  const imageSrc =
    typeof image === 'string' ? image : image?.src

  const price = Number(selectedSize?.price || 0)
  const oldPrice = Number(selectedSize?.oldPrice || 0)

  const discount =
    oldPrice > price && oldPrice > 0
      ? Math.round(((oldPrice - price) / oldPrice) * 100)
      : 0

  return (
    <section className="min-h-screen bg-[#faf9f6] px-4 pb-20 pt-28 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/shop"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#173f35] transition hover:gap-3"
        >
          <FiArrowLeft />
          Back to Shop
        </Link>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-2xl bg-[#eeeae2] p-6 sm:min-h-[600px] sm:p-12">
              {imageSrc ? (
                <img
                  src={imageSrc}
                  alt={poster.name}
                  className="max-h-[540px] w-full object-contain drop-shadow-2xl"
                />
              ) : (
                <p className="text-sm text-gray-400">
                  Image not available
                </p>
              )}

              {poster.bestseller && (
                <span className="absolute left-5 top-5 bg-[#173f35] px-4 py-2 text-[10px] font-bold uppercase tracking-[2px] text-white">
                  Bestseller
                </span>
              )}

              {discount > 0 && (
                <span className="absolute right-5 top-5 bg-[#c94d3d] px-4 py-2 text-xs font-bold text-white">
                  {discount}% OFF
                </span>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between border-b border-[#173f35]/10 pb-4">
              <p className="text-xs font-medium uppercase tracking-[2px] text-gray-500">
                Premium Wall Art Collection
              </p>

              <span className="text-xs text-[#173f35]">
                Original Artwork
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center py-2">
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#c16b4c]">
              {poster.category}
            </p>

            <h1 className="mt-4 font-bebas text-4xl leading-tight text-[#173f35] sm:text-5xl lg:text-6xl">
              {poster.name}
            </h1>

            <p className="mt-5 max-w-lg text-sm leading-7 text-gray-500 sm:text-base">
              {poster.description}
            </p>

            <div className="my-7 border-y border-[#173f35]/10 py-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-3xl font-bold text-[#173f35]">
                  ₹{price.toLocaleString('en-IN')}
                </span>

                {oldPrice > price && (
                  <>
                    <span className="text-lg text-gray-400 line-through">
                      ₹{oldPrice.toLocaleString('en-IN')}
                    </span>

                    <span className="bg-[#e9eee8] px-3 py-1 text-xs font-bold text-[#173f35]">
                      Save {discount}%
                    </span>
                  </>
                )}
              </div>

              <p className="mt-2 text-xs text-gray-400">
                Inclusive of all applicable taxes
              </p>
            </div>

            <div>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-[1.5px] text-[#173f35]">
                  Select Size
                </h3>

                <span className="text-xs text-gray-400">
                  {selectedSize?.size || 'No size selected'}
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                {poster.sizes?.map((item) => {
                  const isSelected =
                    selectedSize?.size === item.size

                  return (
                    <button
                      key={item.size}
                      type="button"
                      onClick={() => handleSizeChange(item)}
                      className={`min-w-[75px] border px-5 py-3 text-sm font-semibold transition ${
                        isSelected
                          ? 'border-[#173f35] bg-[#173f35] text-white'
                          : 'border-[#173f35]/20 bg-white text-[#173f35] hover:border-[#173f35]'
                      }`}
                    >
                      {item.size}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-7 flex items-center gap-2 text-sm">
              {poster.inStock ? (
                <>
                  <FiCheck className="text-green-700" />
                  <span className="font-medium text-green-700">
                    In Stock
                  </span>
                </>
              ) : (
                <span className="font-medium text-red-600">
                  Currently Unavailable
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!poster.inStock || !selectedSize}
              className="mt-6 flex w-full items-center justify-center gap-3 bg-[#173f35] px-6 py-5 text-sm font-bold uppercase tracking-[2px] text-white transition hover:bg-[#24594a] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {added ? (
                <>
                  <FiCheck size={18} />
                  Added to Cart
                </>
              ) : (
                <>
                  <FiShoppingBag size={18} />
                  Add to Cart
                  <FiArrowUpRight size={18} />
                </>
              )}
            </button>

            {added && (
              <Link
                href="/cart"
                className="mt-3 text-center text-xs font-bold uppercase tracking-[1.5px] text-[#c16b4c] hover:underline"
              >
                View Shopping Cart
              </Link>
            )}

            <div className="mt-8 grid grid-cols-2 gap-5 border-t border-[#173f35]/10 pt-7">
              <div className="flex items-start gap-3">
                <FiShield
                  className="mt-1 shrink-0 text-[#173f35]"
                  size={20}
                />

                <div>
                  <p className="text-xs font-bold text-[#173f35]">
                    Premium Quality
                  </p>

                  <p className="mt-1 text-xs leading-5 text-gray-400">
                    Carefully crafted poster prints
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FiTruck
                  className="mt-1 shrink-0 text-[#173f35]"
                  size={20}
                />

                <div>
                  <p className="text-xs font-bold text-[#173f35]">
                    Safe Packaging
                  </p>

                  <p className="mt-1 text-xs leading-5 text-gray-400">
                    Secure packaging for delivery
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PosterInfo
