#!/bin/bash
cd "$(dirname "$0")"

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  PolInsight → Vercel Deploy"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# 1. Install deps if needed
if [ ! -d "node_modules" ]; then
  echo "▶ Installing dependencies…"
  npm install
fi

# 2. Build
echo "▶ Building (tsc + vite)…"
npm run build || { echo "✗ Build failed — fix errors above first."; exit 1; }
echo "✓ Build succeeded"
echo ""

# 3. Install Vercel CLI if missing
if ! command -v vercel &>/dev/null; then
  echo "▶ Installing Vercel CLI globally…"
  npm install -g vercel
fi

# 4. Deploy to production
echo "▶ Deploying to Vercel (production)…"
echo "   (If first time: Vercel will ask a few setup questions)"
echo ""
vercel --prod

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Done! Your live URL is above ↑"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
