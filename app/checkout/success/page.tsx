import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Order Confirmed',
  description: 'Your order has been successfully placed.',
};

export default function CheckoutSuccessPage() {
  return (
    <div className="page-transition pt-24 pb-16 min-h-screen flex items-center justify-center">
      <div className="section-padding text-center">
        <div className="glass-card rounded-3xl p-12 max-w-lg mx-auto">
          {/* Success Icon */}
          <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6 animate-scale-in">
            <svg className="w-10 h-10 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>

          <h1 className="font-display text-3xl font-bold text-white mb-3">
            Order Confirmed! 🎉
          </h1>
          <p className="text-surface-200/60 mb-8 leading-relaxed">
            Thank you for your purchase! Your order has been placed successfully. 
            You&apos;ll receive a confirmation email shortly with your order details.
          </p>

          <div className="glass rounded-xl p-4 mb-8 text-left">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-surface-200/40">Order Status</span>
              <span className="text-green-400 font-medium">Processing</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-surface-200/40">Estimated Delivery</span>
              <span className="text-white font-medium">5-7 business days</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/products" className="btn-primary">
              Continue Shopping
            </Link>
            <Link href="/" className="btn-secondary">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
