#!/bin/bash
echo "=== StreamCore Android Setup ==="
echo "1. Instalando dependencias Capacitor..."
bun add @capacitor/core @capacitor/cli @capacitor/android @capacitor/app @capacitor/status-bar @capacitor/splash-screen @capacitor/preferences @capacitor/browser @capacitor/haptics

echo "2. Copiando archivos..."
cp capacitor.config.ts ../ 2>/dev/null || cp capacitor.config.ts ../../ 2>/dev/null || echo "Copia manual: capacitor.config.ts -> raiz"
cp next.config.ts ../ 2>/dev/null || echo "Copia next.config.ts -> raiz"

echo "Listo! Ahora ejecuta:"
echo "bun run build"
echo "npx cap add android"
echo "npx cap sync android"
echo "npx cap open android"
