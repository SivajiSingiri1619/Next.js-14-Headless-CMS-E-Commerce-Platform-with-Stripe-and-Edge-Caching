import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { stripe, isStripeConfigured, formatAmountForStripe, CURRENCY } from '@/lib/stripe';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Get cart items
    const cartItems = await prisma.cartItem.findMany({
      where: { userId: user.id },
      include: { product: true },
    });

    if (cartItems.length === 0) {
      return NextResponse.json(
        { error: 'Cart is empty' },
        { status: 400 }
      );
    }

    const { shippingAddress } = await request.json();

    // Calculate total
    const total = cartItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

    if (isStripeConfigured() && stripe) {
      // Create Stripe Checkout Session
      const lineItems = cartItems.map((item) => ({
        price_data: {
          currency: CURRENCY,
          product_data: {
            name: item.product.name,
            description: item.product.description.slice(0, 200),
            images: item.product.images.slice(0, 1),
          },
          unit_amount: formatAmountForStripe(item.product.price),
        },
        quantity: item.quantity,
      }));

      const checkoutSession = await stripe.checkout.sessions.create({
        mode: 'payment',
        payment_method_types: ['card'],
        line_items: lineItems,
        success_url: `${process.env.NEXTAUTH_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.NEXTAUTH_URL}/cart`,
        metadata: {
          userId: user.id,
          shippingAddress: shippingAddress || '',
        },
        customer_email: user.email,
      });

      return NextResponse.json({ sessionId: checkoutSession.id });
    } else {
      // Mock mode - create order directly
      const order = await prisma.order.create({
        data: {
          userId: user.id,
          total: total * 1.08, // Including tax
          status: 'COMPLETED',
          stripeSessionId: `cs_test_mock_${Date.now()}`,
          shippingAddress,
          orderItems: {
            create: cartItems.map((item) => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.product.price,
            })),
          },
        },
      });

      // Clear the cart
      await prisma.cartItem.deleteMany({
        where: { userId: user.id },
      });

      return NextResponse.json({
        sessionId: `cs_test_mock_${order.id}`,
        orderId: order.id,
      });
    }
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
