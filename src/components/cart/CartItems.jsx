
'use client'

import Link from 'next/link'
import { useAppProvider } from '@/context/AppContext'
import {
  FiArrowLeft,
  FiMinus,
  FiPlus,
  FiTrash2,
  FiShoppingBag,
  FiShield,
  FiTruck,
  FiTag,
} from 'react-icons/fi'

const CartItems = () => {
  const {
    cartItems,
    cartCount,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useAppProvider()

  const formatPrice = (price) =>
    Number(price || 0).toLocaleString('en-IN')

  return (
    <section className="min-h-screen bg-[#faf9f6] px-4 pb-20 pt-28 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-[3px] text-[#c16b4c]">
            Your Selection
          </p>

          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-bebas text-5xl text-[#173f35] sm:text-6xl">
                Shopping Cart
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                Your favourite posters, all in one place.
              </p>
            </div>

            <span className="text-sm font-medium text-[#173f35]">
              {cartCount} {cartCount === 1 ? 'Item' : 'Items'}
            </span>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center rounded-xl border border-[#173f35]/10 bg-white px-5 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#173f35]/5">
              <FiShoppingBag size={32} className="text-[#173f35]" />
            </div>

            <h2 className="mt-6 font-bebas text-3xl text-[#173f35]">
              Your Cart Is Empty
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
              Looks like you haven't added any posters yet. Explore our
              collection and find something you love.
            </p>

            <Link
              href="/shop"
              className="mt-7 inline-flex items-center gap-3 bg-[#173f35] px-7 py-4 text-xs font-bold uppercase tracking-[2px] text-white transition hover:bg-[#24594a]"
            >
              Explore Posters
              <FiArrowLeft className="rotate-180" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_380px]">
            <div>
              <div className="hidden grid-cols-[1fr_120px_100px] border-b border-[#173f35]/15 pb-4 text-[10px] font-bold uppercase tracking-[2px] text-gray-400 sm:grid">
                <span>Product</span>
                <span className="text-center">Quantity</span>
                <span className="text-right">Subtotal</span>
              </div>

              <div className="divide-y divide-[#173f35]/10">
                {cartItems.map((item) => {
                  const image = Array.isArray(item.image)
                    ? item.image[0]
                    : item.image

                  const imageSrc =
                    typeof image === 'string' ? image : image?.src

                  return (
                    <div
                      key={`${item.id}-${item.size}`}
                      className="grid grid-cols-1 gap-5 py-7 sm:grid-cols-[1fr_120px_100px] sm:items-center"
                    >
                      <div className="flex gap-5">
                        <div className="flex h-32 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#eeeae2]">
                          {imageSrc ? (
                            <img
                              src={imageSrc}
                              alt={item.name}
                              className="h-full w-full object-contain p-2"
                            />
                          ) : (
                            <FiShoppingBag
                              size={25}
                              className="text-[#173f35]/40"
                            />
                          )}
                        </div>

                        <div className="flex flex-col justify-center">
                          <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#c16b4c]">
                            {item.category || 'Poster Collection'}
                          </p>

                          <h2 className="mt-2 max-w-xs font-bebas text-2xl leading-tight text-[#173f35]">
                            {item.name}
                          </h2>

                          <p className="mt-2 text-xs text-gray-500">
                            Size: {item.size}
                          </p>

                          <p className="mt-2 text-sm font-bold text-[#173f35]">
                            ₹{formatPrice(item.price)}
                          </p>

                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(item.id, item.size)
                            }
                            className="mt-3 flex w-fit items-center gap-1.5 text-xs text-red-500 transition hover:text-red-700"
                          >
                            <FiTrash2 size={13} />
                            Remove
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 sm:justify-center">
                        <button
                          type="button"
                          onClick={() =>
                            decreaseQuantity(item.id, item.size)
                          }
                          className="flex h-8 w-8 items-center justify-center border border-[#173f35]/15 text-[#173f35] transition hover:bg-[#173f35] hover:text-white"
                          aria-label="Decrease quantity"
                        >
                          <FiMinus size={12} />
                        </button>

                        <span className="min-w-5 text-center text-sm font-semibold text-[#173f35]">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            increaseQuantity(item.id, item.size)
                          }
                          className="flex h-8 w-8 items-center justify-center border border-[#173f35]/15 text-[#173f35] transition hover:bg-[#173f35] hover:text-white"
                          aria-label="Increase quantity"
                        >
                          <FiPlus size={12} />
                        </button>
                      </div>

                      <div className="flex justify-between sm:block sm:text-right">
                        <span className="text-xs text-gray-400 sm:hidden">
                          Subtotal
                        </span>

                        <span className="text-sm font-bold text-[#173f35]">
                          ₹{formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>

              <Link
                href="/shop"
                className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[1.5px] text-[#173f35] transition hover:text-[#c16b4c]"
              >
                <FiArrowLeft />
                Continue Shopping
              </Link>
            </div>

            <aside className="rounded-xl border border-[#173f35]/10 bg-white p-6 sm:p-8">
              <h2 className="font-bebas text-3xl text-[#173f35]">
                Order Summary
              </h2>

              <div className="mt-7 space-y-5 border-b border-[#173f35]/10 pb-6">
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Subtotal ({cartCount} items)</span>
                  <span className="font-semibold text-[#173f35]">
                    ₹{formatPrice(cartTotal)}
                  </span>
                </div>

                <div className="flex justify-between text-sm text-gray-500">
                  <span>Shipping</span>
                  <span className="font-semibold text-green-700">
                    Free
                  </span>
                </div>

                <div className="flex justify-between text-sm text-gray-500">
                  <span>Discount</span>
                  <span className="font-semibold text-[#c16b4c]">
                    - ₹0
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <span className="font-bold text-[#173f35]">Total</span>
                <span className="text-2xl font-bold text-[#173f35]">
                  ₹{formatPrice(cartTotal)}
                </span>
              </div>

              <div className="mt-6 flex items-center gap-3 border border-[#173f35]/10 p-3">
                <FiTag className="text-[#173f35]" />
                <span className="flex-1 text-xs text-gray-400">
                  Discount codes coming soon
                </span>
              </div>

              <button
                type="button"
                disabled
                className="mt-6 flex w-full cursor-not-allowed items-center justify-center gap-3 bg-[#173f35]/60 px-5 py-4 text-xs font-bold uppercase tracking-[2px] text-white"
              >
                Checkout Coming Soon
                <FiShoppingBag size={16} />
              </button>

              <div className="mt-7 space-y-4 border-t border-[#173f35]/10 pt-6">
                <div className="flex items-center gap-3">
                  <FiShield className="text-[#173f35]" size={18} />
                  <span className="text-xs text-gray-500">
                    Safe and secure shopping
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <FiTruck className="text-[#173f35]" size={18} />
                  <span className="text-xs text-gray-500">
                    Carefully packed delivery
                  </span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  )
}

export default CartItems
