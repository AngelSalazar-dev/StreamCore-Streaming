import { Capacitor, registerPlugin } from "@capacitor/core";
import { useEffect } from "react";

const ImmersiveMode = registerPlugin<{
  enter(): Promise<void>;
  exit(): Promise<void>;
}>("ImmersiveMode");

export function useImmersiveMode(): void {
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    ImmersiveMode.enter().catch(() => {});
    // También ocultar status bar explícitamente para que SystemBars no deje padding gris.
    try {
      const StatusBar = (Capacitor as any).Plugins?.StatusBar || (window as any).StatusBar;
      if (StatusBar && StatusBar.hide) StatusBar.hide();
    } catch {}
    return () => { ImmersiveMode.exit().catch(() => {}); };
  }, []);
}
