import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.noorkids.app',
  appName: 'Noor Kids',
  webDir: 'dist',
  backgroundColor: '#163a5f',
  android: {
    // Everything is bundled; the app never loads remote content.
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
  plugins: {
    SystemBars: {
      // Injects --safe-area-inset-* CSS variables so layouts stay correct on older WebViews.
      insetsHandling: 'css',
      style: 'DARK',
    },
  },
};

export default config;
