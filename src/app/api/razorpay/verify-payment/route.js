import { NextResponse } from 'next/server'
import crypto from 'crypto'


export async function POST(request) {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = await request.json()

    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return NextResponse.json(
        { error: 'Missing payment information.' },
        { status: 400 }
      )
    }

    const keyId = process.env.RAZORPAY_KEY_ID
    const secret = process.env.RAZORPAY_KEY_SECRET

    if (!keyId || !secret) {
      return NextResponse.json(
        { error: 'Razorpay keys are missing.' },
        { status: 500 }
      )
    }

    const generatedSignature = crypto
      .createHmac('sha256', secret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex')

    const received = Buffer.from(razorpay_signature, 'hex')
    const generated = Buffer.from(generatedSignature, 'hex')

    if (
      received.length !== generated.length ||
      !crypto.timingSafeEqual(received, generated)
    ) {
      return NextResponse.json(
        { error: 'Invalid payment signature.' },
        { status: 400 }
      )
    }

    const credentials = Buffer.from(`${keyId}:${secret}`).toString('base64')

    const headers = {
      Authorization: `Basic ${credentials}`,
    }

    const [paymentResponse, orderResponse] = await Promise.all([
      fetch(
        `https://api.razorpay.com/v1/payments/${encodeURIComponent(razorpay_payment_id)}`,
        { headers, cache: 'no-store' }
      ),
      fetch(
        `https://api.razorpay.com/v1/orders/${encodeURIComponent(razorpay_order_id)}`,
        { headers, cache: 'no-store' }
      ),
    ])

    if (!paymentResponse.ok || !orderResponse.ok) {
      return NextResponse.json(
        { error: 'Unable to verify payment with Razorpay.' },
        { status: 502 }
      )
    }

    const payment = await paymentResponse.json()
    const order = await orderResponse.json()

    if (
      payment.order_id !== order.id ||
      payment.amount !== order.amount ||
      payment.currency !== order.currency ||
      order.currency !== 'INR'
    ) {
      return NextResponse.json(
        { error: 'Payment details do not match.' },
        { status: 400 }
      )
    }

    if (payment.status !== 'captured') {
      return NextResponse.json(
        { error: `Payment is not captured. Status: ${payment.status}` },
        { status: 409 }
      )
    }

    return NextResponse.json({
      success: true,
      paymentId: payment.id,
      message: 'Payment verified successfully.',
    })
  } catch (error) {
    console.error('VERIFY PAYMENT ERROR:', error)

    return NextResponse.json(
      { error: 'Payment verification failed.' },
      { status: 500 }
    )
  }
}