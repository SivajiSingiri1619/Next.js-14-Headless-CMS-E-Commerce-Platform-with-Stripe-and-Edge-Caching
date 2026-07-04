#!/bin/sh
set -e

echo "🔄 Waiting for database to be ready..."
sleep 2

echo "📦 Running Prisma migrations..."
npx prisma db push --accept-data-loss

echo "🌱 Seeding database..."
npx prisma db seed || echo "⚠️ Seed may have already been applied, continuing..."

echo "🚀 Starting Next.js application..."
exec npm run dev
