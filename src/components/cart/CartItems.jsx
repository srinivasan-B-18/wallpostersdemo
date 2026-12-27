
'use client'

import { useAppProvider } from '@/context/AppContext'
import Image from 'next/image'
import Link from 'next/link'
import {
  FiMinus,
  FiPlus,
  FiTrash2,
  FiShoppingBag,
} from 'react-icons/fi'

const CartItems = ({ poster }) => {
  const { removeFromCart, increaseQuantity, decreaseQuantity } = useAppProvider()

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-[1fr_320px]">
      <div className="space-y-4">
        {poster?.length > 0 ? (
          poster.map((item) => (
            <div
              key={`${item.id}-${item.selectedSize}`}
              className="flex flex-col gap-5 rounded-xl border border-black/5 bg-white p-4 sm:flex-row sm:items-center"
            >
              <div className="relative h-36 w-full overflow-hidden rounded-lg bg-[#f5f3ef] sm:h-32 sm:w-28 sm:shrink-0">
                {item.images ? (
                  <Image
                    src={item.images}
                    alt={item.name || 'Poster'}
                    fill
                    sizes="(max-width: 640px) 100vw, 112px"
                    className="object-contain p-2"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-gray-400">
                    Image unavailable
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="mb-1 text-xs font-medium uppercase tracking-wider text-[#FF6538]">
                    {item.category}
                  </p>

                  <h3 className="text-base font-semibold text-[#202020]">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Size: {item.selectedSize}
                  </p>

                  <p className="mt-2 font-semibold text-[#202020]">
                    ₹{(
                      Number(item.price) * item.quantity
                    ).toLocaleString('en-IN')}
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    ₹{Number(item.price).toLocaleString('en-IN')} each
                  </p>
                </div>

                <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">
                  <div className="flex items-center gap-3 rounded-md border border-black/10 px-3 py-2">
                    <button
                      type="button"
                      disabled={item.quantity <= 1}
                      onClick={()=> decreaseQuantity(item.id, item.selectedSize)}
                      className="text-gray-500 transition hover:text-[#FF6538] disabled:opacity-30"
                    >
                      <FiMinus size={14} />
                    </button>

                    <span className="text-sm font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => increaseQuantity(item.id, item.selectedSize)}
                      className="text-gray-500 transition hover:text-[#FF6538]"
                    >
                      <FiPlus size={14} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item)}
                    className="flex items-center gap-2 text-xs font-medium text-gray-400 transition hover:text-red-500"
                  >
                    <FiTrash2 size={15} />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl bg-white px-5 py-16 text-center">
            <FiShoppingBag size={40} className="mb-4 text-[#FF6538]" />

            <h3 className="text-xl font-semibold text-[#202020]">
              Your cart is empty
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Discover posters that match your style.
            </p>

            <Link
              href="/shop/products"
              className="mt-6 rounded-md bg-[#FF6538] px-6 py-3 text-sm font-semibold text-white hover:bg-[#e94e25]"
            >
              Explore Posters
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default CartItems
