'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { formatPrice } from '@/lib/utils';
import Link from 'next/link';

export default function CheckoutPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [cartTotal, setCartTotal] = useState(0);
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'US',
  });

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  useEffect(() => {
    if (session) {
      setFormData((prev) => ({ ...prev, email: session.user?.email || '' }));
      fetchCart();
    }
  }, [session]);

  const fetchCart = async () => {
    try {
      const res = await fetch('/api/cart');
      if (res.ok) {
        const data = await res.json();
        setCartItems(data.items);
        setCartTotal(data.total);
      }
    } catch (error) {
      console.error('Failed to fetch cart:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cartItems,
          shippingAddress: `${formData.firstName} ${formData.lastName}, ${formData.address}, ${formData.city}, ${formData.state} ${formData.zip}, ${formData.country}`,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.sessionId && data.sessionId.startsWith('cs_')) {
          // Redirect to Stripe Checkout
          const { loadStripe } = await import('@stripe/stripe-js');
          const stripe = await loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);
          if (stripe) {
            await stripe.redirectToCheckout({ sessionId: data.sessionId });
          }
        } else {
          // Mock mode - redirect to success
          router.push('/checkout/success?session_id=mock_session');
        }
      } else {
        const error = await res.json();
        alert(error.error || 'Checkout failed');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('An error occurred during checkout');
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="pt-24 pb-16 min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-surface-700 border-t-brand-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="page-transition pt-24 pb-16 min-h-screen">
      <div className="section-padding">
        <h1 className="font-display text-4xl font-bold text-white mb-8">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-2 space-y-8">
              {/* Contact */}
              <div className="glass-card rounded-2xl p-6">
                <h2 className="font-display text-lg font-bold text-white mb-4">
                  Contact Information
                </h2>
                <input
                  type="email"
                  data-testid="checkout-email-input"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="input-field"
                  required
                />
              </div>

              {/* Shipping */}
              <div className="glass-card rounded-2xl p-6" data-testid="checkout-shipping-address">
                <h2 className="font-display text-lg font-bold text-white mb-4">
                  Shipping Address
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First name"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="input-field"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Last name"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="input-field"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Street address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="input-field sm:col-span-2"
                    required
                  />
                  <input
                    type="text"
                    placeholder="City"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="input-field"
                    required
                  />
                  <input
                    type="text"
                    placeholder="State"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="input-field"
                    required
                  />
                  <input
                    type="text"
                    placeholder="ZIP Code"
                    value={formData.zip}
                    onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                    className="input-field"
                    required
                  />
                  <select
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="input-field"
                  >
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="UK">United Kingdom</option>
                    <option value="AU">Australia</option>
                  </select>
                </div>
              </div>

              {/* Payment Info */}
              <div className="glass-card rounded-2xl p-6">
                <h2 className="font-display text-lg font-bold text-white mb-4">
                  Payment
                </h2>
                <p className="text-surface-200/50 text-sm mb-4">
                  You will be redirected to Stripe&apos;s secure checkout to complete your payment.
                </p>
                <div className="flex items-center gap-3">
                  <div className="px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                    <span className="text-sm font-medium text-surface-200">💳 Visa</span>
                  </div>
                  <div className="px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                    <span className="text-sm font-medium text-surface-200">💳 Mastercard</span>
                  </div>
                  <div className="px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                    <span className="text-sm font-medium text-surface-200">💳 Amex</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="glass-card rounded-2xl p-6 sticky top-24">
                <h2 className="font-display text-lg font-bold text-white mb-4">Order Summary</h2>

                {/* Items */}
                <div className="space-y-3 mb-6">
                  {cartItems.map((item: any) => (
                    <div key={item.productId} className="flex justify-between text-sm">
                      <span className="text-surface-200/60 truncate mr-2">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="text-white font-medium flex-shrink-0">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/5 pt-4 space-y-2">
                  <div className="flex justify-between text-sm text-surface-200/60">
                    <span>Subtotal</span>
                    <span>{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-surface-200/60">
                    <span>Shipping</span>
                    <span className="text-green-400">Free</span>
                  </div>
                  <div className="flex justify-between text-sm text-surface-200/60">
                    <span>Tax (8%)</span>
                    <span>{formatPrice(cartTotal * 0.08)}</span>
                  </div>
                  <div className="border-t border-white/5 pt-3 mt-3">
                    <div className="flex justify-between">
                      <span className="font-bold text-white">Total</span>
                      <span className="font-bold gradient-text text-xl">{formatPrice(cartTotal * 1.08)}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  data-testid="checkout-submit-button"
                  disabled={loading || cartItems.length === 0}
                  className="btn-primary w-full mt-6"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Complete Order
                      <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                      </svg>
                    </>
                  )}
                </button>

                <p className="text-xs text-surface-200/30 text-center mt-4">
                  🔒 Secured by Stripe. Your payment information is encrypted.
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
