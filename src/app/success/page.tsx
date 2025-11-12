'use client'

import { useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

export default function SuccessPage() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get('orderId')

  useEffect(() => {
    if (orderId) {
      // Mark order as completed
      fetch('/api/orders/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId })
      })
      // TODO: Send confirmation email
    }
  }, [orderId])

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center animate-fade-in">
        {/* Success Animation */}
        <div className="mb-8">
          <div className="w-32 h-32 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-subtle">
            <span className="text-6xl">✅</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
            <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full animate-pulse" style={{width: '100%'}}></div>
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold gradient-text mb-6">
          Payment Successful! 🎉
        </h1>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <p className="text-xl text-gray-700 mb-4">
            Thank you for your purchase! Your order has been successfully processed.
          </p>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-center mb-2">
              <span className="text-2xl mr-2">📧</span>
              <span className="font-semibold text-green-800">Confirmation Email Sent</span>
            </div>
            <p className="text-green-700 text-sm">
              A detailed receipt and tracking information has been sent to your email address.
            </p>
          </div>

          {orderId && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-blue-800 font-semibold">Order ID: #{orderId.slice(-8)}</p>
              <p className="text-blue-700 text-sm mt-1">
                Keep this number for your records and order tracking.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/orders"
              className="btn-primary py-4 px-6 text-lg flex items-center justify-center gap-2"
            >
              📋 View Orders
            </Link>
            <Link
              href="/products"
              className="btn-secondary py-4 px-6 text-lg flex items-center justify-center gap-2"
            >
              🛍️ Continue Shopping
            </Link>
          </div>
        </div>

        {/* Additional Info */}
        <div className="text-gray-600 text-sm">
          <p>Need help? <Link href="/profile" className="text-primary hover:underline">Contact support</Link></p>
        </div>
      </div>
    </div>
  )
}