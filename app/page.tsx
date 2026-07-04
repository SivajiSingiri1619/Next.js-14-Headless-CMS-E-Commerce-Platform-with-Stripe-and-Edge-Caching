import HeroSection from '@/components/HeroSection';
import ProductCard from '@/components/ProductCard';
import prisma from '@/lib/prisma';
import Link from 'next/link';

export const revalidate = 60;

async function getFeaturedProducts() {
  const products = await prisma.product.findMany({
    where: { featured: true },
    take: 8,
    orderBy: { createdAt: 'desc' },
  });
  return products;
}

async function getCategories() {
  const products = await prisma.product.findMany({
    select: { category: true },
    distinct: ['category'],
  });
  return products.map((p) => p.category);
}

export default async function HomePage() {
  const [featuredProducts, categories] = await Promise.all([
    getFeaturedProducts(),
    getCategories(),
  ]);

  const categoryIcons: Record<string, string> = {
    Electronics: '⚡',
    Clothing: '👕',
    'Home & Garden': '🏡',
    Accessories: '👜',
  };

  return (
    <div className="page-transition">
      <HeroSection />

      {/* Categories Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-dots opacity-30" />
        <div className="section-padding relative">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Shop by Category
            </h2>
            <p className="text-surface-200/50 max-w-xl mx-auto">
              Explore our carefully curated categories
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => (
              <Link
                key={category}
                href={`/products?category=${encodeURIComponent(category)}`}
                className="glass-card rounded-2xl p-6 text-center group"
              >
                <div className="text-4xl mb-3">{categoryIcons[category] || '📦'}</div>
                <h3 className="font-semibold text-white group-hover:text-brand-300 transition-colors">
                  {category}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 relative">
        <div className="section-padding">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="badge mb-3">Featured Collection</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                Handpicked for You
              </h2>
            </div>
            <Link
              href="/products"
              className="btn-secondary hidden sm:inline-flex"
            >
              View All
              <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
              />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link href="/products" className="btn-primary">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-hero-gradient opacity-50" />
        <div className="section-padding relative">
          <div className="glass rounded-3xl p-12 sm:p-16 text-center">
            <h2 className="font-display text-3xl sm:text-5xl font-bold gradient-text-hero mb-6">
              Ready to Elevate Your Shopping?
            </h2>
            <p className="text-surface-200/60 max-w-2xl mx-auto mb-8 text-lg">
              Join thousands of satisfied customers who have discovered the NovaMart difference. 
              Premium products, exceptional service, seamless experience.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/products" className="btn-primary text-lg !px-8 !py-4">
                Start Shopping
              </Link>
              <Link href="/register" className="btn-secondary text-lg !px-8 !py-4">
                Create Account
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
