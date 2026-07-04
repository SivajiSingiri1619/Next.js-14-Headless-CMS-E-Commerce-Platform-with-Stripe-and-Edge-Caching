import { NextRequest, NextResponse } from 'next/server';
import { stripe, isStripeConfigured } from '@/lib/stripe';
import prisma from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    if (!isStripeConfigured() || !stripe) {
      return NextResponse.json(
        { message: 'Stripe not configured, webhook skipped' },
        { status: 200 }
      );
    }

    const body = await request.text();
    const signature = request.headers.get('stripe-signature');

    if (!signature) {
      return NextResponse.json(
        { error: 'Missing stripe-signature header' },
        { status: 400 }
      );
    }

    let event;

    try {
      event = stripe.webhooks.constructEvent(
        body,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET!
      );
    } catch (err: any) {
      console.error('Webhook signature verification failed:', err.message);
      return NextResponse.json(
        { error: `Webhook Error: ${err.message}` },
        { status: 400 }
      );
    }

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as any;
        
        const userId = session.metadata?.userId;
        const shippingAddress = session.metadata?.shippingAddress;

        if (!userId) {
          console.error('No userId in session metadata');
          break;
        }

        // Get cart items for this user
        const cartItems = await prisma.cartItem.findMany({
          where: { userId },
          include: { product: true },
        });

        if (cartItems.length === 0) {
          console.log('Cart is already empty for user:', userId);
          break;
        }

        // Calculate total
        const total = cartItems.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        );

        // Create order
        await prisma.order.create({
          data: {
            userId,
            total,
            status: 'COMPLETED',
            stripePaymentIntentId: session.payment_intent,
            stripeSessionId: session.id,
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

        // Update stock
        for (const item of cartItems) {
          await prisma.product.update({
            where: { id: item.productId },
            data: {
              stock: { decrement: item.quantity },
            },
          });
        }

        // Clear the cart
        await prisma.cartItem.deleteMany({
          where: { userId },
        });

        console.log(`✅ Order created for user ${userId}`);
        break;
      }

      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object as any;
        console.error('Payment failed:', paymentIntent.id);
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (error) {
    console.error('Webhook handler error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    );
  }
}
