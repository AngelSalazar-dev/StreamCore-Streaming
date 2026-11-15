# Plan de acción final — Barra gris del reproductor (persistía tras todos los fixes)

## Estado actual (02:00 AM, nov 2026)
- App nativa Android (Capacitor + Next.js + React) con reproductor WebView.
- Fixes probados y compilados en APK (`C:\Users\USUARIO DELL\Desktop\StreamCore-DEBUG.apk`):
  1. `MainActivity.java`: `WindowCompat.setDecorFitsSystemWindows(false)`, `FLAG_FULLSCREEN`, `SYSTEM_UI_FLAG_IMMERSIVE_STICKY/HIDE_NAVIGATION`, `setStatusBarColor(TRANSPARENT)`, `post({setPadding(0)})`, `onConfigurationChanged({setPadding(0)})`.
  2. `ImmersiveModePlugin.java`: `hide()` + `requestLayout()` + `setPadding(0)`.
  3. `useImmersiveMode.ts`: `StatusBar.hide()`.
  4. `Movie/TV Player.tsx`: `div {relative overflow-hidden, width:100vw, height:100dvh}` + overlay `absolute inset-0 z-[9999] bg-black/90 pointer-events-none` + `Card {shadow:none, radius:none, h-[100dvh], w-screen, style{padding:0,margin:0,border:0}}` + iframe `absolute inset-0 z-10 h-full w-full`.
  5. `Movie/TV Header.tsx`: `h-14`, `p-1`, `pointer-events-none`, `opacity-0`.
  6. `SafeWebViewClient.java`: whitelist + bloqueo ads + `onPageFinished` → iframe `position:fixed;top:0;left:0;width:100%;height:100%;border:none` + body margin/padding 0.
  7. `players.ts`: todos los latinos → `https://vidsrc.cc/v3/embed/movie/${id}` (commit: *test: cambiar embed a vidsrc.cc*).
- **Resultado retest físico**: la barra gris persiste (se mantiene en zona de notificaciones en vertical, fija al girar).

## Diagnóstico
- No es PWA (layout sin SafeArea, no hay padding lateral).
- No es TopNavbar/BottomNavbar/AdsWarning (TopNavbar retorna null en /player; AdsWarning es modal).
- No es simple SafeAreaView/padding (ya forzado con setPadding(0) y CSS).

## Plan final recomendado
1. **Confirmar causa**: el fondo gris proviene del contenido inyectado por el iframe del provider (cross-origin) → inyectar CSS más profundo (ej. `iframe { position: fixed; inset: 0; width: 100vw; height: 100vh; }` + `scroll-behavior`) o cambiar a provider HLS directo.
2. **Solución alternativa**: reemplazar el iframe por `<video>` HLS (ej. via `hls.js` o `react-native-webview`'s `JavaScriptInterface`) o usar `WebViewClient` con `WebViewAssetLoader` para servir contenido propio.
3. **Si no se resuelve**: aceptar la barrera como proveedor y priorizar latino con `vidsrc.cc`; reportar.

## Estado actual (para continuar)
- Último APK: `C:\Users\USUARIO DELL\Desktop\StreamCore-DEBUG.apk` (09:34 AM, 6 MB, con inyección CSS).
- Último commit relevante: `test: cambiar embed a vidsrc.cc para descartar provider (bloqueo barra gris)`.
- Falta: verificación final con el usuario en device real.

## Siguiente paso concreto
- Probar provider alternativo (p.ej. `multiembed` o `https://vidsrc.cc/v3/embed/movie/${id}` ya probado) con inyección CSS → ya hecho (vidsrc).
- Si persiste → probablemente el fondo gris es del propio iframe/provider → reportar como proveedor (ya con latino usando vidsrc ahora).
