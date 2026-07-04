import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { formatPrice } from '@/lib/utils';
import ProductGallery from '@/components/ProductGallery';
import AddToCartButton from './AddToCartButton';
import Link from 'next/link';

export const revalidate = 60;

async function getProduct(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
  });
  return product;
}

export async function generateStaticParams() {
  const products = await prisma.product.findMany({
    select: { slug: true },
  });
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const product = await getProduct(params.slug);
  if (!product) return { title: 'Product Not Found' };

  return {
    title: product.name,
    description: product.description.slice(0, 160),
    openGraph: {
      title: product.name,
      description: product.description.slice(0, 160),
      images: product.images,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = await getProduct(params.slug);

  if (!product) {
    notFound();
  }

  // JSON-LD structured data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images,
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'USD',
      availability: product.stock > 0
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: 'NovaMart',
      },
    },
    category: product.category,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="page-transition pt-24 pb-16">
        <div className="section-padding">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-surface-200/40 mb-8">
            <Link href="/" className="hover:text-brand-400 transition-colors">Home</Link>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
            <Link href="/products" className="hover:text-brand-400 transition-colors">Products</Link>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
            <span className="text-brand-300">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Image Gallery */}
            <ProductGallery images={product.images} productName={product.name} />

            {/* Product Info */}
            <div className="flex flex-col">
              {/* Category Badge */}
              <span className="badge mb-4 self-start">{product.category}</span>

              {/* Title */}
              <h1
                data-testid="product-title"
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
              >
                {product.name}
              </h1>

              {/* Price */}
              <div className="flex items-center gap-4 mb-6">
                <span
                  data-testid="product-price"
                  className="text-3xl font-bold gradient-text"
                >
                  {formatPrice(product.price)}
                </span>
                {product.featured && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    Featured
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-surface-200/60 leading-relaxed text-lg mb-8">
                {product.description}
              </p>

              {/* Stock Status */}
              <div className="flex items-center gap-3 mb-8">
                {product.stock > 0 ? (
                  <>
                    <span className="flex items-center gap-2 text-green-400 text-sm font-medium">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      In Stock
                    </span>
                    <span className="text-sm text-surface-200/40">
                      ({product.stock} available)
                    </span>
                  </>
                ) : (
                  <span className="flex items-center gap-2 text-red-400 text-sm font-medium">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    Out of Stock
                  </span>
                )}
              </div>

              {/* Add to Cart */}
              <AddToCartButton
                productId={product.id}
                inStock={product.stock > 0}
              />

              {/* Features */}
              <div className="mt-10 pt-8 border-t border-white/5">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                  Why Choose This Product
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: '🚚', label: 'Free Shipping', desc: 'On orders over $50' },
                    { icon: '🔄', label: '30-Day Returns', desc: 'Easy returns policy' },
                    { icon: '🛡️', label: 'Warranty', desc: '1-year manufacturer' },
                    { icon: '💎', label: 'Premium Quality', desc: 'Carefully curated' },
                  ].map((feature) => (
                    <div key={feature.label} className="flex items-start gap-3">
                      <span className="text-xl">{feature.icon}</span>
                      <div>
                        <p className="text-sm font-medium text-white">{feature.label}</p>
                        <p className="text-xs text-surface-200/40">{feature.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
