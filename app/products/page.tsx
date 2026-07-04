import prisma from '@/lib/prisma';
import ProductCard from '@/components/ProductCard';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Products',
  description: 'Browse our complete collection of premium products. From electronics to fashion, find everything you need.',
};

export const revalidate = 60;

async function getProducts(category?: string) {
  const where = category ? { category } : {};
  const products = await prisma.product.findMany({
    where,
    orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }],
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

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const [products, categories] = await Promise.all([
    getProducts(searchParams.category),
    getCategories(),
  ]);

  return (
    <div className="page-transition pt-24 pb-16">
      <div className="section-padding">
        {/* Header */}
        <div className="mb-12">
          <span className="badge mb-4">Our Collection</span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            {searchParams.category || 'All Products'}
          </h1>
          <p className="text-surface-200/50 text-lg max-w-2xl">
            Discover our curated selection of premium products, handpicked for quality and style.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          <a
            href="/products"
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              !searchParams.category
                ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30'
                : 'glass-card hover:bg-brand-500/10 text-surface-200'
            }`}
          >
            All
          </a>
          {categories.map((category) => (
            <a
              key={category}
              href={`/products?category=${encodeURIComponent(category)}`}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                searchParams.category === category
                  ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30'
                  : 'glass-card hover:bg-brand-500/10 text-surface-200'
              }`}
            >
              {category}
            </a>
          ))}
        </div>

        {/* Products count */}
        <div className="mb-6">
          <p className="text-sm text-surface-200/40">
            Showing <span className="text-brand-400 font-semibold">{products.length}</span> products
          </p>
        </div>

        {/* Product Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-white mb-2">No products found</h3>
            <p className="text-surface-200/50">Try adjusting your filters or browse all products.</p>
          </div>
        )}
      </div>
    </div>
  );
}
