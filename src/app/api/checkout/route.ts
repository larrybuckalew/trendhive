import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import prisma from '@/lib/prisma'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '')

export async function POST(request: NextRequest) {
  try {
    const { items, userId } = await request.json()

    const total = items.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0)

    // Check stock and decrement
    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: { id: item.id }
      })
      if (!product || product.stock < item.quantity) {
        return NextResponse.json({ error: 'Insufficient stock' }, { status: 400 })
      }
    }

    // Create order
    const order = await prisma.order.create({
      data: {
        userId,
        total,
        status: 'pending',
        orderItems: {
          create: items.map((item: any) => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price
          }))
        }
      }
    })

    // Decrement stock
    for (const item of items) {
      await prisma.product.update({
        where: { id: item.id },
        data: { stock: { decrement: item.quantity } }
      })
    }

    const lineItems = items.map((item: any) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.name,
          images: item.imageUrl ? [item.imageUrl] : []
        },
        unit_amount: Math.round(item.price * 100)
      },
      quantity: item.quantity
    }))

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_DOMAIN}/success?orderId=${order.id}`,
      cancel_url: `${process.env.NEXT_PUBLIC_DOMAIN}/cart`,
      metadata: {
        orderId: order.id
      }
    })

    return NextResponse.json({ url: session.url })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create checkout session' }, { status: 500 })
  }
}