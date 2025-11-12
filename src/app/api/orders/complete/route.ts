import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const { orderId } = await request.json()

    await prisma.order.update({
      where: { id: orderId },
      data: { status: 'completed' }
    })

    // TODO: Send confirmation email to user

    return NextResponse.json({ message: 'Order completed' })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to complete order' }, { status: 500 })
  }
}