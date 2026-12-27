
import { NextResponse } from 'next/server'
import Razorpay from 'razorpay'
import { createClient } from '@supabase/supabase-js'

export async function POST(request) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY
    const keyId = process.env.RAZORPAY_KEY_ID
    const keySecret = process.env.RAZORPAY_KEY_SECRET

    if (!supabaseUrl || !supabaseKey || !keyId || !keySecret) {
      console.error('Missing payment environment variables')

      return NextResponse.json(
        { error: 'Payment environment variables are missing.' },
        { status: 500 }
      )
    }

    const body = await request.json()
    const { items } = body

    if (!Array.isArray(items) || items.length === 0 || items.length > 30) {
      return NextResponse.json(
        { error: 'Your cart is empty or invalid.' },
        { status: 400 }
      )
    }

    for (const item of items) {
      if (
        !item.id ||
        !Number.isInteger(Number(item.quantity)) ||
        Number(item.quantity) < 1 ||
        Number(item.quantity) > 20
      ) {
        return NextResponse.json(
          { error: 'Invalid product or quantity in your cart.' },
          { status: 400 }
        )
      }
    }

    const supabase = createClient(supabaseUrl, supabaseKey)

    const ids = [...new Set(items.map((item) => String(item.id)))]

    const { data: posters, error: supabaseError } = await supabase
      .from('posters')
      .select('*')
      .in('id', ids)

    if (supabaseError) {
      console.error('SUPABASE PRODUCT FETCH ERROR:', {
        message: supabaseError.message,
        code: supabaseError.code,
        details: supabaseError.details,
        hint: supabaseError.hint,
      })

      return NextResponse.json(
        {
          error: 'Unable to fetch product details.',
          details: supabaseError.message,
          code: supabaseError.code,
        },
        { status: 500 }
      )
    }

    if (!posters || posters.length !== ids.length) {
      console.error('PRODUCTS NOT FOUND:', {
        requestedIds: ids,
        returnedIds: (posters || []).map((poster) => String(poster.id)),
      })

      return NextResponse.json(
        { error: 'One or more products could not be found.' },
        { status: 400 }
      )
    }

    const posterMap = new Map(
      posters.map((poster) => [String(poster.id), poster])
    )

    let total = 0

    for (const item of items) {
      const poster = posterMap.get(String(item.id))
      const quantity = Number(item.quantity)
      const selectedSize = String(item.selectedSize || '')

      if (!poster) {
        return NextResponse.json(
          { error: 'A product in your cart was not found.' },
          { status: 400 }
        )
      }

      if (poster.inStock === false) {
        return NextResponse.json(
          { error: `${poster.name} is currently out of stock.` },
          { status: 400 }
        )
      }

      let sizes = poster.sizes

      if (typeof sizes === 'string') {
        try {
          sizes = JSON.parse(sizes)
        } catch {
          return NextResponse.json(
            { error: `Invalid size data for ${poster.name}.` },
            { status: 400 }
          )
        }
      }

      let unitPrice

      if (Array.isArray(sizes) && sizes.length > 0) {
        const selected = sizes.find(
          (option) =>
            String(option.size ?? option.name ?? option.label) === selectedSize
        )

        if (!selected) {
          return NextResponse.json(
            { error: `Selected size unavailable for ${poster.name}.` },
            { status: 400 }
          )
        }

        unitPrice = Number(selected.price)
      } else if (
        sizes &&
        typeof sizes === 'object' &&
        !Array.isArray(sizes)
      ) {
        const selected = sizes[selectedSize]

        if (selected === undefined) {
          return NextResponse.json(
            { error: `Selected size unavailable for ${poster.name}.` },
            { status: 400 }
          )
        }

        unitPrice = Number(
          typeof selected === 'object' ? selected.price : selected
        )
      } else {
        if (selectedSize && selectedSize !== 'Standard') {
          return NextResponse.json(
            { error: `Invalid size for ${poster.name}.` },
            { status: 400 }
          )
        }

        unitPrice = Number(poster.price)
      }

      if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
        return NextResponse.json(
          { error: `Invalid database price for ${poster.name}.` },
          { status: 400 }
        )
      }

      total += unitPrice * quantity
    }

    const amount = Math.round(total * 100)

    if (!Number.isSafeInteger(amount) || amount <= 0) {
      return NextResponse.json(
        { error: 'Invalid payment amount.' },
        { status: 400 }
      )
    }

    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    })

    const order = await razorpay.orders.create({
      amount,
      currency: 'INR',
      receipt: `poster_${Date.now()}`,
    })

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || keyId,
    })
  } catch (error) {
    console.error('CREATE ORDER ERROR:', error)

    return NextResponse.json(
      {
        error: 'Unable to create Razorpay order.',
        details: error.message,
      },
      { status: 500 }
    )
  }
}
