# StreamCore Android - Setup

1. Copia capacitor.config.ts a la raíz de tu proyecto
2. Reemplaza next.config.ts con el de este pack (haz backup del tuyo)
3. bun add @capacitor/core @capacitor/cli @capacitor/android @capacitor/app @capacitor/status-bar @capacitor/splash-screen @capacitor/preferences @capacitor/browser @capacitor/haptics
4. Crea src/hooks/useCapacitorInit.ts y pega el contenido
5. Crea src/components/CapacitorProvider.tsx
6. Envuelve tu layout.tsx con <CapacitorProvider>
7. Para abrir trailers usa openTrailer() en vez de window.open

Comandos:
bun run cap:build -> genera out/
npx cap add android (solo primera vez)
npx cap sync android
npx cap open android -> abre Android Studio

En Android Studio: Run para probar en tu cel.

Para Play Store:
Build > Generate Signed Bundle > Android App Bundle
Guarda el keystore.jks, lo necesitarás siempre.

Notas Supabase:
- Añade en Supabase Dashboard > Auth > URL Configuration:
  Site URL: https://streamcore.app
  Additional Redirect URLs: com.angelsalazar.streamcore://auth-callback

- Env vars (.env.local) siguen funcionando, pero deben estar en build time porque output: export es estático.