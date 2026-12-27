
'use client'

import Link from 'next/link'
import {
  FiArrowLeft,
  FiShoppingBag,
  FiShield,
  FiTruck,
  FiArrowRight,
} from 'react-icons/fi'
import { FaIndianRupeeSign } from 'react-icons/fa6'
import CartItems from '@/components/cart/CartItems'
import { useAppProvider } from '@/context/AppContext'
import { useRouter } from 'next/navigation'

const CartPage = () => {
  const router = useRouter()
  const { cart } = useAppProvider()

  const cartItems = Array.isArray(cart) ? cart : []

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price || 0) * Number(item.quantity || 1),
    0
  )

  const deliveryCharge = subtotal > 0 ? 0 : 0
  const total = subtotal + deliveryCharge

  const handleCheckout = () => {
    if (cartItems.length === 0) return

    router.push('/checkout')
  }

  return (
    <main className="min-h-screen bg-[#faf9f6] px-4 py-12 md:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-5 border-b border-black/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#FF6538]">
              Your Collection
            </p>

            <h1 className="font-bebas text-5xl tracking-wide text-[#202020] md:text-6xl">
              Shopping Cart<span className="text-[#FF6538]">.</span>
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Your favourite posters, all in one place.
            </p>
          </div>

          <Link
            href="/shop/products"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#202020] transition-colors hover:text-[#FF6538]"
          >
            <FiArrowLeft size={17} />
            Continue Shopping
          </Link>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_350px] lg:gap-12">
          <section className="min-w-0">
            <div className="mb-5 flex items-center gap-2">
              <FiShoppingBag className="text-[#FF6538]" size={19} />

              <h2 className="text-lg font-semibold text-[#202020]">
                Cart Items
                <span className="ml-2 text-sm font-normal text-gray-400">
                  ({cartItems.length})
                </span>
              </h2>
            </div>

            <div className="rounded-xl border border-black/5 bg-white p-4 shadow-sm md:p-6">
              <CartItems poster={cartItems} />
            </div>
          </section>

          <aside className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
            <h2 className="font-bebas text-3xl tracking-wide text-[#202020]">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4 border-b border-black/10 pb-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>

                <span className="flex items-center gap-1 font-semibold text-[#202020]">
                  <FaIndianRupeeSign />
                  {subtotal.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Delivery</span>

                <span className="font-semibold text-green-600">
                  {deliveryCharge === 0 ? 'Free' : `₹${deliveryCharge}`}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between py-5">
              <span className="font-semibold text-[#202020]">
                Total Amount
              </span>

              <span className="flex items-center gap-1 text-xl font-bold text-[#202020]">
                <FaIndianRupeeSign />
                {total.toLocaleString('en-IN')}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              disabled={cartItems.length === 0}
              className="flex w-full items-center justify-center gap-3 rounded-md bg-[#FF6538] px-5 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#e94e25] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Proceed To Checkout
              <FiArrowRight size={18} />
            </button>

            <div className="mt-6 space-y-4 border-t border-black/10 pt-6">
              <div className="flex items-center gap-3">
                <FiTruck className="text-[#FF6538]" size={19} />

                <div>
                  <p className="text-sm font-semibold text-[#202020]">
                    Reliable Delivery
                  </p>
                  <p className="text-xs text-gray-500">
                    Delivered to your doorstep.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FiShield className="text-[#FF6538]" size={19} />

                <div>
                  <p className="text-sm font-semibold text-[#202020]">
                    Secure Shopping
                  </p>
                  <p className="text-xs text-gray-500">
                    Your shopping experience matters to us.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}

export default CartPage
