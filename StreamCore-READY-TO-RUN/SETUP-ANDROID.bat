@echo off
echo StreamCore - Setup Android READY
echo Instalando dependencias...
call bun add @capacitor/core @capacitor/cli @capacitor/android @capacitor/app @capacitor/status-bar @capacitor/splash-screen @capacitor/preferences @capacitor/browser @capacitor/haptics
call bun add -D @capacitor/assets
echo Build...
call bun run build
echo Agregando Android...
call npx cap add android
echo Sync...
call npx cap sync android
call npx capacitor-assets generate --iconBackgroundColor "#000000" --splashBackgroundColor "#000000" --icon assets/icon-1024.png --splash assets/splash-1280x1920.png
call npx cap sync android
echo TODO LISTO! Ejecuta npx cap open android
