'use client'

import Link from 'next/link'
import { FiArrowLeft, FiShoppingBag, FiShield, FiTruck } from 'react-icons/fi'
import CartItems from '@/components/cart/CartItems'
import { useAppProvider } from '@/context/AppContext'

const CartPage = () => {

  const {cart} = useAppProvider();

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
            href="/shop"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#202020] transition-colors hover:text-[#FF6538]"
          >
            <FiArrowLeft size={17} />
            Continue Shopping
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px] lg:gap-12">
          <section className="min-w-0">
            <div className="mb-5 flex items-center gap-2">
              <FiShoppingBag className="text-[#FF6538]" size={19} />
              <h2 className="text-lg font-semibold text-[#202020]">
                Cart Items
              </h2>
            </div>

            <div className="rounded-xl border border-black/5 bg-white p-4 shadow-sm md:p-6">
              <CartItems poster={cart}/>
            </div>
          </section>

          {/* <aside className="h-fit rounded-xl border border-black/5 bg-white p-6 shadow-sm">
            <h2 className="font-bebas text-2xl tracking-wide text-[#202020]">
              Shopping Benefits
            </h2>

            <div className="my-6 space-y-5">
              <div className="flex items-start gap-3">
                <FiTruck className="mt-1 shrink-0 text-[#FF6538]" size={20} />
                <div>
                  <h3 className="text-sm font-semibold text-[#202020]">
                    Secure Delivery
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    Your posters packed carefully and delivered safely.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FiShield className="mt-1 shrink-0 text-[#FF6538]" size={20} />
                <div>
                  <h3 className="text-sm font-semibold text-[#202020]">
                    Quality Guaranteed
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    Premium poster quality for your favourite spaces.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-black/10 pt-5">
              <p className="text-xs leading-5 text-gray-500">
                Shipping charges and your final order total will be calculated at checkout.
              </p>

              <Link
                href="/shop"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-md bg-[#FF6538] px-5 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#e94e25]"
              >
                Explore More Posters
                <FiArrowLeft className="rotate-180" size={16} />
              </Link>
            </div>
          </aside> */}
        </div>

      </div>
    </main>
  )
}

export default CartPage