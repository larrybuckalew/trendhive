'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCartStore } from '@/lib/cart-store'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function CartPage() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCartStore()
  const { data: session } = useSession()
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-fade-in">
          <h1 className="text-4xl font-bold gradient-text text-center mb-8">
            🛒 Your Shopping Cart
          </h1>

          {items.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-8xl mb-6">🛍️</div>
              <h2 className="text-2xl font-semibold text-gray-700 mb-4">Your cart is empty</h2>
              <p className="text-gray-600 mb-8">Discover amazing products and add them to your cart!</p>
              <Link href="/products" className="btn-primary text-lg px-8 py-4">
                Start Shopping
              </Link>
            </div>
          ) : (
            <>
              <div className="space-y-6 mb-8">
                {items.map((item, index) => (
                  <div
                    key={item.id}
                    className="card p-6 animate-fade-in"
                    style={{animationDelay: `${index * 0.1}s`}}
                  >
                    <div className="flex items-center gap-6">
                      {/* Product Image */}
                      <div className="flex-shrink-0">
                        {item.imageUrl ? (
                          <Image
                            src={item.imageUrl}
                            alt={item.name}
                            width={100}
                            height={100}
                            className="w-24 h-24 object-cover rounded-lg shadow-md"
                            unoptimized
                          />
                        ) : (
                          <div className="w-24 h-24 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center">
                            <span className="text-2xl">📦</span>
                          </div>
                        )}
                      </div>

                      {/* Product Details */}
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-1">{item.name}</h3>
                        <p className="text-2xl font-bold gradient-text">${item.price}</p>
                        <p className="text-sm text-gray-600">Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-10 h-10 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors duration-200"
                        >
                          <span className="text-xl font-bold">-</span>
                        </button>
                        <span className="text-xl font-semibold w-12 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-10 h-10 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors duration-200"
                        >
                          <span className="text-xl font-bold">+</span>
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors duration-200"
                        title="Remove item"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Cart Summary */}
              <div className="card p-8 animate-fade-in" style={{animationDelay: '0.3s'}}>
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Cart Summary</h2>
                    <div className="space-y-2 text-gray-600">
                      <p>{items.length} item{items.length !== 1 ? 's' : ''} in your cart</p>
                      <p>Shipping calculated at checkout</p>
                    </div>
                  </div>

                  <div className="lg:text-right">
                    <div className="text-3xl font-bold gradient-text mb-6">
                      Total: ${total().toFixed(2)}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={clearCart}
                        className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-semibold transition-colors duration-200"
                      >
                        🗑️ Clear Cart
                      </button>

                      <button
                        onClick={async () => {
                          if (!session) {
                            router.push('/auth/signin')
                            return
                          }
                          const response = await fetch('/api/checkout', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ items, userId: session.user.id })
                          })
                          const { url } = await response.json()
                          window.location.href = url
                        }}
                        className="btn-primary px-8 py-3 text-lg"
                      >
                        🚀 Proceed to Checkout
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}