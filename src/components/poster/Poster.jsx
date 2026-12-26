'use client'

import Image from 'next/image'
import Link from 'next/link'
import { FiArrowUpRight } from 'react-icons/fi'

const Poster = ({ poster }) => {
  return (
        <div className="group flex h-full flex-col overflow-hidden rounded-md border border-green/10 bg-white p-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
    <Link
      href={`/shop/product/${poster.slug || poster.id}`}
      className="relative block aspect-[3/4] overflow-hidden bg-background"
    >
      {poster.images ? (
  <img
    src={poster.images}
    alt={poster.name || 'Poster'}
    loading="lazy"
    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
  />
) : (
  <div className="flex h-full items-center justify-center text-sm text-gray-400">
    Image unavailable
  </div>
)}
    </Link>

      <div className="flex flex-1 flex-col gap-3 p-2 pt-4">
        <h2 className="line-clamp-1 text-center font-bebas text-xl tracking-wide text-green">
          {poster.name}
        </h2>

        <div className="mt-auto flex items-center justify-between border-t border-green/10 pt-3">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-green/40">
              Starting from
            </p>
            <p className="text-lg font-bold text-green">
              ₹{poster.sizes[0]?.price}
            </p>
          </div>

          <Link
            href={`/shop/product/${poster.slug || poster.id}`}
            className="flex items-center gap-2 bg-green px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider text-cream transition-colors hover:bg-red"
          >
            View
            <FiArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Poster
