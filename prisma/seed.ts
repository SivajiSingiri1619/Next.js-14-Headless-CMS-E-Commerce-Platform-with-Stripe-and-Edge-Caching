import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const products = [
  {
    slug: 'quantum-wireless-headphones',
    name: 'Quantum Wireless Headphones',
    description: 'Experience unparalleled audio with our Quantum Wireless Headphones. Featuring advanced noise cancellation, 40-hour battery life, and premium memory foam ear cushions. Built with aerospace-grade materials for lasting durability and comfort during extended listening sessions.',
    price: 299.99,
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80'],
    stock: 150,
    category: 'Electronics',
    featured: true,
  },
  {
    slug: 'aurora-smart-watch-pro',
    name: 'Aurora Smart Watch Pro',
    description: 'The Aurora Smart Watch Pro combines cutting-edge health monitoring with elegant design. Track heart rate, blood oxygen, sleep patterns, and 50+ workout modes. Features an always-on AMOLED display with 5-day battery life and water resistance up to 50m.',
    price: 449.99,
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80'],
    stock: 85,
    category: 'Electronics',
    featured: true,
  },
  {
    slug: 'nebula-4k-action-camera',
    name: 'Nebula 4K Action Camera',
    description: 'Capture every adventure in stunning 4K resolution at 120fps. The Nebula features advanced image stabilization, waterproof design up to 30m, and a dual-screen setup for easy selfie framing. Includes mounting kit and 64GB memory card.',
    price: 379.99,
    images: ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80'],
    stock: 60,
    category: 'Electronics',
    featured: true,
  },
  {
    slug: 'titanium-mechanical-keyboard',
    name: 'Titanium Mechanical Keyboard',
    description: 'Premium mechanical keyboard with hot-swappable switches, per-key RGB backlighting, and a solid titanium frame. Features N-key rollover, programmable macros, and a detachable USB-C cable. Available with Cherry MX or Gateron switches.',
    price: 189.99,
    images: ['https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80'],
    stock: 120,
    category: 'Electronics',
    featured: false,
  },
  {
    slug: 'eclipse-noise-cancelling-earbuds',
    name: 'Eclipse Noise-Cancelling Earbuds',
    description: 'Ultra-compact true wireless earbuds with adaptive noise cancellation and spatial audio support. IPX5 water resistance, 8-hour playback per charge with additional 24 hours from the charging case. Crystal-clear call quality with 6-mic array.',
    price: 199.99,
    images: ['https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=800&q=80'],
    stock: 200,
    category: 'Electronics',
    featured: true,
  },
  {
    slug: 'cascade-portable-speaker',
    name: 'Cascade Portable Speaker',
    description: 'Room-filling 360° sound in a portable, rugged design. The Cascade delivers deep bass and crisp highs with 20-hour battery life. IP67 rated for dust and water protection. Pair two speakers for stereo sound.',
    price: 129.99,
    images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80'],
    stock: 175,
    category: 'Electronics',
    featured: false,
  },
  {
    slug: 'heritage-leather-jacket',
    name: 'Heritage Leather Jacket',
    description: 'Handcrafted from premium full-grain Italian leather, the Heritage jacket features a timeless design with modern details. Satin-lined interior, YKK zippers, and reinforced stitching ensure this jacket lasts a lifetime. Available in black and cognac.',
    price: 549.99,
    images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80'],
    stock: 30,
    category: 'Clothing',
    featured: true,
  },
  {
    slug: 'alpine-performance-sneakers',
    name: 'Alpine Performance Sneakers',
    description: 'Engineered for both performance and style. These sneakers feature responsive cushioning, breathable knit upper, and a durable rubber outsole. Perfect for running, gym workouts, or casual everyday wear. Ultra-lightweight at just 280g.',
    price: 159.99,
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80'],
    stock: 250,
    category: 'Clothing',
    featured: true,
  },
  {
    slug: 'merino-wool-overcoat',
    name: 'Merino Wool Overcoat',
    description: 'Luxurious double-breasted overcoat crafted from 100% Australian merino wool. Features a classic notch lapel, flap pockets, and a rear vent for ease of movement. Fully lined with a premium silk-blend interior.',
    price: 699.99,
    images: ['https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80'],
    stock: 25,
    category: 'Clothing',
    featured: false,
  },
  {
    slug: 'organic-cotton-tee-collection',
    name: 'Organic Cotton Tee Collection',
    description: 'Set of 3 premium organic cotton t-shirts in essential colors. Pre-shrunk, enzyme-washed for a soft hand feel. Reinforced neck and shoulder seams. Ethically manufactured with GOTS certification. Available in S through XXL.',
    price: 79.99,
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80'],
    stock: 500,
    category: 'Clothing',
    featured: false,
  },
  {
    slug: 'cashmere-blend-scarf',
    name: 'Cashmere Blend Scarf',
    description: 'Luxuriously soft cashmere-silk blend scarf in a generous 200x70cm size. Perfect for wrapping, draping, or wearing as a shawl. Features hand-rolled edges and comes in a signature gift box. Available in 8 colors.',
    price: 129.99,
    images: ['https://images.unsplash.com/photo-1601924994987-69e26d50dc64?w=800&q=80'],
    stock: 80,
    category: 'Accessories',
    featured: false,
  },
  {
    slug: 'artisan-ceramic-vase-set',
    name: 'Artisan Ceramic Vase Set',
    description: 'Set of 3 handcrafted ceramic vases in graduated sizes. Each piece features a unique reactive glaze finish that creates one-of-a-kind color variations. Perfect for fresh or dried flower arrangements. Includes small, medium, and large sizes.',
    price: 89.99,
    images: ['https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800&q=80'],
    stock: 45,
    category: 'Home & Garden',
    featured: false,
  },
  {
    slug: 'smart-led-desk-lamp',
    name: 'Smart LED Desk Lamp',
    description: 'Architect-designed LED desk lamp with wireless charging pad. Features 5 color temperature modes, stepless dimming, and a built-in USB port. The adjustable arm spans 24 inches with 180° rotation. Voice assistant compatible.',
    price: 119.99,
    images: ['https://images.unsplash.com/photo-1507473885765-e6ed057ab882?w=800&q=80'],
    stock: 90,
    category: 'Home & Garden',
    featured: true,
  },
  {
    slug: 'bamboo-cutting-board-set',
    name: 'Bamboo Cutting Board Set',
    description: 'Eco-friendly set of 3 bamboo cutting boards with juice grooves and easy-grip handles. Made from sustainably harvested Moso bamboo that is naturally antimicrobial. Includes small, medium, and large boards with a countertop stand.',
    price: 49.99,
    images: ['https://images.unsplash.com/photo-1594226801341-41427b4e5c22?w=800&q=80'],
    stock: 160,
    category: 'Home & Garden',
    featured: false,
  },
  {
    slug: 'minimalist-wall-clock',
    name: 'Minimalist Wall Clock',
    description: 'Scandinavian-inspired wall clock with a silent sweep movement. The 12-inch diameter clock features a natural oak frame, matte white face, and brass hour markers. Requires 1 AA battery. Includes mounting hardware.',
    price: 69.99,
    images: ['https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=800&q=80'],
    stock: 70,
    category: 'Home & Garden',
    featured: false,
  },
  {
    slug: 'voyager-leather-backpack',
    name: 'Voyager Leather Backpack',
    description: 'Full-grain leather backpack designed for the modern professional. Features a padded 15.6" laptop compartment, RFID-blocking pocket, and organizer panels. Water-resistant exterior with antique brass hardware. Capacity: 22L.',
    price: 329.99,
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80'],
    stock: 55,
    category: 'Accessories',
    featured: true,
  },
  {
    slug: 'titanium-aviator-sunglasses',
    name: 'Titanium Aviator Sunglasses',
    description: 'Precision-crafted titanium frame sunglasses with polarized CR-39 lenses offering 100% UV protection. Ultra-lightweight at 20g with adjustable nose pads and spring hinges for a custom fit. Includes hard case and microfiber cloth.',
    price: 249.99,
    images: ['https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80'],
    stock: 100,
    category: 'Accessories',
    featured: true,
  },
  {
    slug: 'handwoven-throw-blanket',
    name: 'Handwoven Throw Blanket',
    description: 'Artisan handwoven throw blanket made from recycled cotton in a classic herringbone pattern. Generously sized at 150x200cm with hand-knotted fringe details. Machine washable and gets softer with each wash.',
    price: 99.99,
    images: ['https://images.unsplash.com/photo-1580301762395-21ce6d555b43?w=800&q=80'],
    stock: 65,
    category: 'Home & Garden',
    featured: false,
  },
  {
    slug: 'precision-chef-knife',
    name: 'Precision Chef Knife',
    description: 'Professional 8-inch chef knife forged from Japanese VG-10 stainless steel with 67 layers of Damascus cladding. Features a pakkawood handle with full tang construction. Hand-sharpened to 15° per side for razor-sharp performance.',
    price: 189.99,
    images: ['https://images.unsplash.com/photo-1593618998160-e34014e67546?w=800&q=80'],
    stock: 40,
    category: 'Home & Garden',
    featured: false,
  },
  {
    slug: 'wireless-charging-station',
    name: 'Wireless Charging Station',
    description: '3-in-1 wireless charging station for phone, watch, and earbuds. Supports Qi fast charging up to 15W with intelligent device detection. Features a premium aluminum alloy base with non-slip silicone pads and LED indicator.',
    price: 69.99,
    images: ['https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&q=80'],
    stock: 130,
    category: 'Electronics',
    featured: false,
  },
  {
    slug: 'canvas-weekender-bag',
    name: 'Canvas Weekender Bag',
    description: 'Vintage-inspired waxed canvas weekender bag with genuine leather trim. Features a spacious main compartment, shoe pocket, and multiple organizer pockets. Water-resistant exterior with sturdy brass zippers. Perfect for 2-3 day trips.',
    price: 179.99,
    images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80'],
    stock: 45,
    category: 'Accessories',
    featured: false,
  },
  {
    slug: 'aromatherapy-diffuser',
    name: 'Aromatherapy Diffuser',
    description: 'Premium ultrasonic essential oil diffuser with a hand-blown glass cover and real wood base. Features 7 ambient LED colors, 4 timer settings, and auto shut-off. Covers up to 400 sq ft. Whisper-quiet operation at 28dB.',
    price: 59.99,
    images: ['https://images.unsplash.com/photo-1602928321679-560bb453f190?w=800&q=80'],
    stock: 95,
    category: 'Home & Garden',
    featured: false,
  },
];

async function main() {
  console.log('🌱 Starting database seed...');

  // Create test user
  const hashedPassword = await bcrypt.hash('Password123!', 12);
  
  const testUser = await prisma.user.upsert({
    where: { email: 'test.user@example.com' },
    update: {},
    create: {
      email: 'test.user@example.com',
      passwordHash: hashedPassword,
      name: 'Test User',
      role: 'USER',
    },
  });
  console.log(`✅ Created test user: ${testUser.email}`);

  // Create admin user
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      passwordHash: hashedPassword,
      name: 'Admin User',
      role: 'ADMIN',
    },
  });
  console.log(`✅ Created admin user: ${adminUser.email}`);

  // Seed products
  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    });
  }
  console.log(`✅ Seeded ${products.length} products`);

  console.log('🎉 Database seed completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
