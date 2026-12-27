
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAppProvider } from '@/context/AppContext'
import {
  FiArrowLeft,
  FiArrowRight,
  FiLock,
  FiShield,
  FiShoppingBag,
  FiCheckCircle,
} from 'react-icons/fi'
import { BiCreditCard } from 'react-icons/bi'

const loadRazorpay = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true)
      return
    }

    const existingScript = document.querySelector(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    )

    if (existingScript) {
      existingScript.addEventListener('load', () => resolve(true), {
        once: true,
      })

      existingScript.addEventListener('error', () => resolve(false), {
        once: true,
      })

      return
    }

    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.async = true

    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)

    document.body.appendChild(script)
  })
}

const CheckoutPage = () => {
  const router = useRouter()
  const { cart = [], setCart } = useAppProvider()

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  })

  const [errors, setErrors] = useState({})
  const [paymentMethod, setPaymentMethod] = useState('razorpay')
  const [isPaying, setIsPaying] = useState(false)
  const [paymentError, setPaymentError] = useState('')

  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price || 0) * Number(item.quantity || 1),
    0
  )

  const delivery = 0
  const total = subtotal + delivery

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    setErrors((prev) => ({
      ...prev,
      [name]: '',
    }))

    setPaymentError('')
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required'
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required'
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Enter a valid email address'
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Enter a valid 10-digit Indian mobile number'
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required'
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required'
    }

    if (!formData.state.trim()) {
      newErrors.state = 'State is required'
    }

    if (!/^\d{6}$/.test(formData.pincode.trim())) {
      newErrors.pincode = 'Enter a valid 6-digit pincode'
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  const handlePayment = async (e) => {
    e.preventDefault()

    if (isPaying) return

    setPaymentError('')

    if (!cart.length) {
      router.push('/cart')
      return
    }

    if (!validateForm()) {
      setPaymentError('Please complete all required fields correctly.')
      return
    }

    if (paymentMethod !== 'razorpay') {
      setPaymentError('Please select a payment method.')
      return
    }

    setIsPaying(true)

    try {
      sessionStorage.setItem(
        'poster-universe-checkout',
        JSON.stringify(formData)
      )

      const loaded = await loadRazorpay()

      if (!loaded || !window.Razorpay) {
        throw new Error(
          'Unable to load Razorpay. Please check your internet connection.'
        )
      }

      const orderResponse = await fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: cart.map((item) => ({
            id: item.id,
            selectedSize: item.selectedSize,
            quantity: item.quantity,
          })),
        }),
      })

      const orderData = await orderResponse.json()

      if (!orderResponse.ok) {
        throw new Error(orderData.error || 'Unable to create payment order.')
      }

      if (!orderData.keyId || !orderData.orderId || !orderData.amount) {
        throw new Error('Invalid Razorpay order information.')
      }

      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'Poster Universe',
        description: 'Poster purchase',
        order_id: orderData.orderId,

        prefill: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          contact: formData.phone,
        },

        notes: {
          address: formData.address,
          city: formData.city,
          state: formData.state,
          pincode: formData.pincode,
        },

        theme: {
          color: '#FF6538',
        },

        handler: async (response) => {
          try {
            const verifyResponse = await fetch(
              '/api/razorpay/verify-payment',
              {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify(response),
              }
            )

            const verifyData = await verifyResponse.json()

            if (!verifyResponse.ok || !verifyData.success) {
              throw new Error(
                verifyData.error || 'Payment verification failed.'
              )
            }

            setCart([])
            sessionStorage.removeItem('poster-universe-checkout')

            alert(
              `Payment successful! Payment ID: ${verifyData.paymentId}`
            )

            router.push('/shop/products')
          } catch (error) {
            console.error('PAYMENT VERIFICATION ERROR:', error)
            setPaymentError(error.message || 'Payment verification failed.')
          } finally {
            setIsPaying(false)
          }
        },

        modal: {
          ondismiss: () => {
            setIsPaying(false)
          },
        },
      }

      const razorpay = new window.Razorpay(options)

      razorpay.on('payment.failed', (response) => {
        console.error('RAZORPAY PAYMENT FAILED:', response.error)

        setPaymentError(
          response.error?.description || 'Payment failed. Please try again.'
        )

        setIsPaying(false)
      })

      razorpay.open()
    } catch (error) {
      console.error('RAZORPAY ERROR:', error)

      setPaymentError(
        error.message || 'Something went wrong. Please try again.'
      )

      setIsPaying(false)
    }
  }

  const inputClass =
    'w-full border border-green/15 bg-white px-4 py-3.5 text-sm text-green outline-none transition-all placeholder:text-green/35 focus:border-red'

  const labelClass =
    'mb-2 block text-[10px] font-bold uppercase tracking-[1.5px] text-green/70'

  if (!cart.length) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-background px-5">
        <div className="max-w-md text-center">
          <FiShoppingBag className="mx-auto mb-5 text-green/30" size={48} />

          <h1 className="font-bebas text-4xl text-green">
            YOUR BAG IS EMPTY
          </h1>

          <p className="mt-3 text-sm text-green/55">
            Add some beautiful posters before proceeding to checkout.
          </p>

          <Link
            href="/shop/products"
            className="mt-7 inline-flex items-center gap-3 bg-red px-7 py-4 text-xs font-bold uppercase tracking-widest text-cream transition hover:bg-green"
          >
            Explore Posters <FiArrowRight />
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background text-green">
      <div className="mx-auto max-w-[1400px] px-5 py-10 md:px-10 md:py-16 lg:px-16">
        <div className="mb-10 flex flex-col justify-between gap-5 border-b border-green/15 pb-8 md:flex-row md:items-end">
          <div>
            <Link
              href="/cart"
              className="mb-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-green/50 transition hover:text-red"
            >
              <FiArrowLeft /> Back to Bag
            </Link>

            <p className="mb-2 text-[10px] font-bold uppercase tracking-[4px] text-red">
              Almost Yours
            </p>

            <h1 className="font-bebas text-5xl tracking-wide md:text-7xl">
              CHECKOUT<span className="text-red">.</span>
            </h1>
          </div>

          <div className="flex items-center gap-2 text-xs text-green/50">
            <FiLock className="text-red" />
            Secure Checkout
          </div>
        </div>

        <form
          onSubmit={handlePayment}
          className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_400px]"
        >
          <div className="space-y-10">
            <section>
              <div className="mb-6 flex items-center gap-4">
                <span className="font-bebas text-3xl text-red">01</span>

                <div>
                  <h2 className="font-bebas text-2xl tracking-wide">
                    CONTACT INFORMATION
                  </h2>

                  <p className="text-xs text-green/45">
                    Where can we reach you?
                  </p>
                </div>
              </div>

              <div>
                <label className={labelClass}>Email Address</label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className={inputClass}
                />

                {errors.email && (
                  <p className="mt-1 text-xs text-red">{errors.email}</p>
                )}
              </div>
            </section>

            <section>
              <div className="mb-6 flex items-center gap-4">
                <span className="font-bebas text-3xl text-red">02</span>

                <div>
                  <h2 className="font-bebas text-2xl tracking-wide">
                    DELIVERY DETAILS
                  </h2>

                  <p className="text-xs text-green/45">
                    Tell us where to deliver your posters.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>First Name</label>

                  <input
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First name"
                    className={inputClass}
                  />

                  {errors.firstName && (
                    <p className="mt-1 text-xs text-red">
                      {errors.firstName}
                    </p>
                  )}
                </div>

                <div>
                  <label className={labelClass}>Last Name</label>

                  <input
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last name"
                    className={inputClass}
                  />

                  {errors.lastName && (
                    <p className="mt-1 text-xs text-red">
                      {errors.lastName}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>Mobile Number</label>

                  <div className="flex">
                    <span className="flex items-center border border-r-0 border-green/15 bg-white px-4 text-sm">
                      +91
                    </span>

                    <input
                      name="phone"
                      type="tel"
                      maxLength={10}
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      className={inputClass}
                    />
                  </div>

                  {errors.phone && (
                    <p className="mt-1 text-xs text-red">{errors.phone}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>Full Address</label>

                  <textarea
                    name="address"
                    rows={3}
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House number, street, area, landmark..."
                    className={`${inputClass} resize-none`}
                  />

                  {errors.address && (
                    <p className="mt-1 text-xs text-red">{errors.address}</p>
                  )}
                </div>

                <div>
                  <label className={labelClass}>City</label>

                  <input
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="City"
                    className={inputClass}
                  />

                  {errors.city && (
                    <p className="mt-1 text-xs text-red">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label className={labelClass}>State</label>

                  <input
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="State"
                    className={inputClass}
                  />

                  {errors.state && (
                    <p className="mt-1 text-xs text-red">{errors.state}</p>
                  )}
                </div>

                <div>
                  <label className={labelClass}>Pincode</label>

                  <input
                    name="pincode"
                    maxLength={6}
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="6-digit pincode"
                    className={inputClass}
                  />

                  {errors.pincode && (
                    <p className="mt-1 text-xs text-red">{errors.pincode}</p>
                  )}
                </div>
              </div>
            </section>

            <section>
              <div className="mb-6 flex items-center gap-4">
                <span className="font-bebas text-3xl text-red">03</span>

                <div>
                  <h2 className="font-bebas text-2xl tracking-wide">
                    PAYMENT METHOD
                  </h2>

                  <p className="text-xs text-green/45">
                    Choose how you want to pay.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPaymentMethod('razorpay')}
                className={`flex w-full items-center justify-between border p-5 text-left transition-all ${
                  paymentMethod === 'razorpay'
                    ? 'border-red bg-red/5'
                    : 'border-green/15 bg-white'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center bg-background text-red">
                    <BiCreditCard size={27} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold">Online Payment</h3>

                    <p className="mt-1 text-xs text-green/45">
                      UPI, Cards, Net Banking and Wallets
                    </p>
                  </div>
                </div>

                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                    paymentMethod === 'razorpay'
                      ? 'border-red bg-red text-white'
                      : 'border-green/30'
                  }`}
                >
                  {paymentMethod === 'razorpay' && (
                    <FiCheckCircle size={13} />
                  )}
                </span>
              </button>

              <div className="mt-4 flex items-start gap-3 bg-green/5 p-4">
                <FiShield className="mt-0.5 shrink-0 text-red" size={18} />

                <p className="text-xs leading-6 text-green/55">
                  Your payment is securely processed through Razorpay.
                  Your card and banking details are not stored on our website.
                </p>
              </div>
            </section>
          </div>

          <aside className="border border-green/10 bg-white p-5 sm:p-7 lg:sticky lg:top-28">
            <div className="mb-6 flex items-center justify-between border-b border-green/10 pb-5">
              <h2 className="font-bebas text-2xl tracking-wide">
                YOUR ORDER
              </h2>

              <span className="text-xs text-green/45">
                {cart.length} {cart.length === 1 ? 'ITEM' : 'ITEMS'}
              </span>
            </div>

            <div className="max-h-[350px] space-y-5 overflow-y-auto">
              {cart.map((item, index) => {
                const image =
                  item.images?.[0] || item.images || item.imageUrl

                return (
                  <div
                    key={`${item.id}-${item.selectedSize || index}`}
                    className="flex gap-4"
                  >
                    <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-background">
                      {image && (
                        <img
                          src={image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      )}

                      <span className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center bg-green text-[10px] text-white">
                        {item.quantity || 1}
                      </span>
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-center">
                      <h3 className="line-clamp-2 text-sm font-bold">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-[10px] uppercase tracking-wider text-green/45">
                        Size: {item.selectedSize || 'Standard'}
                      </p>

                      <p className="mt-2 text-sm font-bold text-red">
                        ₹
                        {(
                          Number(item.price || 0) *
                          Number(item.quantity || 1)
                        ).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-7 space-y-4 border-t border-green/10 pt-6">
              <div className="flex justify-between text-xs text-green/55">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between text-xs text-green/55">
                <span>Delivery Charges</span>
                <span className="font-bold text-green">FREE</span>
              </div>

              <div className="flex justify-between border-t border-green/10 pt-5">
                <span className="font-bebas text-xl">TOTAL</span>

                <span className="font-bebas text-3xl text-red">
                  ₹{total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isPaying}
              className="mt-7 flex w-full items-center justify-center gap-3 bg-red px-5 py-5 text-xs font-bold uppercase tracking-[2px] text-cream transition-all hover:bg-green disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPaying ? 'Processing...' : 'Continue to Payment'}
              {!isPaying && <FiArrowRight size={17} />}
            </button>

            {paymentError && (
              <p className="mt-4 rounded-md bg-red/10 p-3 text-sm text-red">
                {paymentError}
              </p>
            )}

            <p className="mt-4 flex items-center justify-center gap-2 text-center text-[10px] text-green/40">
              <FiLock size={12} />
              Secure and encrypted checkout
            </p>

            <Link
              href="/cart"
              className="mt-5 block text-center text-[10px] font-bold uppercase tracking-widest text-green/50 transition hover:text-red"
            >
              Return to Cart
            </Link>
          </aside>
        </form>
      </div>
    </main>
  )
}

export default CheckoutPage
