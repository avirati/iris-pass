import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'dev.avinashv.irispass',
  appName: 'IRISPass',
  webDir: 'dist',
  bundledWebRuntime: false,
  android: {
    // Targeting API 36 enforces edge-to-edge on Android 16; keep the WebView
    // clear of the status and navigation bars on Android 15+.
    adjustMarginsForEdgeToEdge: 'auto',
    buildOptions: {
      keystoreAlias: process.env.APK_KEYSTORE_ALIAS,
      keystoreAliasPassword: process.env.APK_KEYSTORE_ALIAS_PASS,
      keystorePath: process.env.APK_KEYSTORE_PATH,
      keystorePassword: process.env.APK_KEYSTORE_PASS,
      // Play gets an app bundle, which must be signed with jarsigner; Play
      // re-signs the APKs it serves. For a sideloadable APK, run
      // `cap build android --androidreleasetype APK --signing-type apksigner`
      // (jarsigner alone gives APKs a v1 signature, which Android 11+ rejects).
      releaseType: 'AAB',
      signingType: 'jarsigner',
    },
  },
};

export default config;
