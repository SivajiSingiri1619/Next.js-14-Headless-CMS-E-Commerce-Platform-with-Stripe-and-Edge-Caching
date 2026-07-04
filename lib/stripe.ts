import Stripe from 'stripe';

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

// Create Stripe instance only if we have a real key
export const stripe = stripeSecretKey && !stripeSecretKey.includes('placeholder')
  ? new Stripe(stripeSecretKey, {
      apiVersion: '2023-10-16' as any,
      typescript: true,
    })
  : null;

export const isStripeConfigured = (): boolean => {
  return stripe !== null;
};

export const CURRENCY = 'usd';

export const formatAmountForStripe = (amount: number): number => {
  return Math.round(amount * 100);
};

export const formatAmountFromStripe = (amount: number): number => {
  return amount / 100;
};
