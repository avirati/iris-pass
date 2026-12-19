import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'dev.avinashv.irispass',
  appName: 'IRISPass',
  webDir: 'dist',
  bundledWebRuntime: false,
  android: {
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
