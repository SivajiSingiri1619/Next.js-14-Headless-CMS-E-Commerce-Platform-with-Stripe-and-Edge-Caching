import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-surface-950">
      <div className="section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-purple-500 flex items-center justify-center shadow-glow">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="font-display text-xl font-bold gradient-text">NovaMart</span>
            </Link>
            <p className="text-sm text-surface-200/50 leading-relaxed">
              Premium e-commerce platform offering curated products for the discerning buyer.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Shop</h3>
            <ul className="space-y-3">
              {['All Products', 'Electronics', 'Clothing', 'Home & Garden', 'Accessories'].map((item) => (
                <li key={item}>
                  <Link href="/products" className="text-sm text-surface-200/50 hover:text-brand-400 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-3">
              {['About Us', 'Careers', 'Press', 'Blog', 'Contact'].map((item) => (
                <li key={item}>
                  <Link href="/" className="text-sm text-surface-200/50 hover:text-brand-400 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Support</h3>
            <ul className="space-y-3">
              {['Help Center', 'Shipping', 'Returns', 'Size Guide', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <Link href="/" className="text-sm text-surface-200/50 hover:text-brand-400 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-surface-200/30">
            © {new Date().getFullYear()} NovaMart. All rights reserved. Built with Next.js 14.
          </p>
          <div className="flex items-center gap-4">
            {/* Social Icons */}
            {['GitHub', 'Twitter', 'LinkedIn'].map((social) => (
              <Link
                key={social}
                href="/"
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-brand-500/20 flex items-center justify-center transition-all duration-200 group"
              >
                <span className="text-xs text-surface-200/40 group-hover:text-brand-400 font-medium">
                  {social[0]}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
