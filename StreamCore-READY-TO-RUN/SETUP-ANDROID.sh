#!/bin/bash
set -e
echo "🚀 StreamCore - Setup Android READY"

echo "📦 Instalando dependencias Capacitor..."
bun add @capacitor/core @capacitor/cli @capacitor/android @capacitor/app @capacitor/status-bar @capacitor/splash-screen @capacitor/preferences @capacitor/browser @capacitor/haptics
bun add -d @capacitor/assets

echo "🔧 Generando assets..."
if [ -f "assets/icon-1024.png" ]; then
  npx capacitor-assets generate --iconBackgroundColor '#000000' --splashBackgroundColor '#000000' --icon assets/icon-1024.png --splash assets/splash-1280x1920.png || echo "Assets se generarán después de cap add"
fi

echo "🏗️ Build Next.js (static export)..."
bun run build || npm run build

echo "🤖 Agregando plataforma Android..."
npx cap add android || echo "Android ya existe, sincronizando..."

echo "🔄 Sincronizando..."
npx cap sync android

echo "🎨 Regenerando icons con assets reales..."
npx capacitor-assets generate --iconBackgroundColor '#000000' --splashBackgroundColor '#000000' --icon assets/icon-1024.png --splash assets/splash-1280x1920.png || true

npx cap sync android

echo ""
echo "✅ TODO LISTO!"
echo "Para abrir Android Studio: bun run cap:open  |  npx cap open android"
echo "Para generar AAB: cd android && ./gradlew bundleRelease"
