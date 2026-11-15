# StreamCore - Carpeta lista para VSCode

Esta carpeta contiene TODO lo necesario para convertir tu repo en Android.

## Estructura:
```
capacitor.config.ts           -> Copiar a raíz de tu proyecto
next.config.ts               -> Reemplazar tu next.config.ts (haz backup!)
src/hooks/useCapacitorInit.ts -> Copiar a src/hooks/
src/components/CapacitorProvider.tsx -> Copiar a src/components/
src/utils/openTrailer.ts     -> Copiar a src/utils/
assets/                      -> Iconos y splash
```

## Iconos incluidos:
- icon-1024.png (1024x1024 base para Play Store)
- icon-512, 256, 192, etc para Android mdpi/hdpi/xhdpi
- splash-1280x1920.png para splash screen

## Pasos:
1. Abre esta carpeta en VSCode y revisa los archivos
2. Copia cada archivo a la ruta correspondiente en tu repo StreamCore-Streaming
3. En tu package.json agrega:
   {
  "scripts_add": {
    "cap:add": "cap add android",
    "cap:build": "next build",
    "cap:sync": "cap sync android",
    "cap:open": "cap open android",
    "android": "next build && cap sync android && cap open android"
  },
  "dependencies_add": {
    "@capacitor/core": "^6.2.0",
    "@capacitor/cli": "^6.2.0",
    "@capacitor/android": "^6.2.0",
    "@capacitor/app": "^6.0.1",
    "@capacitor/status-bar": "^6.0.1",
    "@capacitor/splash-screen": "^6.0.1",
    "@capacitor/preferences": "^6.0.1",
    "@capacitor/browser": "^6.0.1",
    "@capacitor/haptics": "^6.0.1"
  }
}

4. Envuelve src/app/layout.tsx con <CapacitorProvider>

5. bun run build && npx cap add android && npx cap sync android && npx cap open android

## Para poner iconos en Android Studio:
Después de npx cap add android, reemplaza:
android/app/src/main/res/mipmap-*/ic_launcher.png con los iconos generados
android/app/src/main/res/drawable/splash.png con assets/splash-1280x1920.png
O usa: npx capacitor-assets generate --iconBackgroundColor '#000000' --splashBackgroundColor '#000000'

Hecho por Angel - StreamCore
