#!/usr/bin/env node
/**
 * Applies Noor Kids branding and privacy settings to the Capacitor-generated Android project.
 * Idempotent: safe to run after every `cap add android` / `cap sync android`.
 *
 *  - launcher icons, adaptive icon, splash and colours from resources/android/res
 *  - removes the INTERNET permission (the app is fully offline; nothing can leave the device)
 *  - disables cloud backup of app data
 *  - sets versionName from package.json and versionCode from $VERSION_CODE (CI run number)
 *  - optional release signing from environment variables (NOOR_KEYSTORE, ...)
 */
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const app = join(root, 'android/app');
if (!existsSync(app)) {
  console.error('android/ not found. Run `npx cap add android` first.');
  process.exit(1);
}
const res = join(app, 'src/main/res');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));

// 1. Resources. Bitmap splash screens are replaced by a vector layer-list (drawable/splash.xml).
for (const dir of readdirSync(res)) {
  const png = join(res, dir, 'splash.png');
  if (dir.startsWith('drawable') && existsSync(png)) rmSync(png);
}
rmSync(join(res, 'drawable-v24/ic_launcher_foreground.xml'), { force: true });
rmSync(join(res, 'values/ic_launcher_background.xml'), { force: true });
cpSync(join(root, 'resources/android/res'), res, { recursive: true, force: true });

// 2. Manifest: no network permission, no cloud backup.
const manifestPath = join(app, 'src/main/AndroidManifest.xml');
let manifest = readFileSync(manifestPath, 'utf8');
manifest = manifest.replace(/\s*<uses-permission android:name="android\.permission\.INTERNET"\s*\/>/g, '');
manifest = manifest.replace('android:allowBackup="true"', 'android:allowBackup="false"');
if (!manifest.includes('android:fullBackupContent')) {
  manifest = manifest.replace('android:allowBackup="false"', 'android:allowBackup="false"\n        android:fullBackupContent="false"');
}
writeFileSync(manifestPath, manifest);

// 3. Launch theme: brand colour for the Android 12+ system splash.
const stylesPath = join(res, 'values/styles.xml');
let styles = readFileSync(stylesPath, 'utf8');
if (!styles.includes('windowSplashScreenBackground')) {
  styles = styles.replace(
    /<style name="AppTheme.NoActionBarLaunch" parent="Theme.SplashScreen">([\s\S]*?)<\/style>/,
    `<style name="AppTheme.NoActionBarLaunch" parent="Theme.SplashScreen">
        <item name="android:background">@drawable/splash</item>
        <item name="windowSplashScreenBackground">@color/noor_night</item>
        <item name="windowSplashScreenAnimatedIcon">@mipmap/ic_launcher_foreground</item>
        <item name="postSplashScreenTheme">@style/AppTheme.NoActionBar</item>
    </style>`,
  );
  writeFileSync(stylesPath, styles);
}

// 4. Versioning and optional release signing.
const gradlePath = join(app, 'build.gradle');
let gradle = readFileSync(gradlePath, 'utf8');
const versionCode = Number(process.env.VERSION_CODE) || 1;
gradle = gradle.replace(/versionCode \d+/, `versionCode ${versionCode}`).replace(/versionName "[^"]*"/, `versionName "${pkg.version}"`);
const marker = '// noor-kids:signing';
if (!gradle.includes(marker)) {
  gradle += `
${marker}
android {
    signingConfigs {
        release {
            if (System.getenv("NOOR_KEYSTORE")) {
                storeFile file(System.getenv("NOOR_KEYSTORE"))
                storePassword System.getenv("NOOR_KEYSTORE_PASSWORD")
                keyAlias System.getenv("NOOR_KEY_ALIAS")
                keyPassword System.getenv("NOOR_KEY_PASSWORD")
            }
        }
    }
    buildTypes {
        release {
            if (System.getenv("NOOR_KEYSTORE")) {
                signingConfig signingConfigs.release
            }
        }
    }
}
`;
}
writeFileSync(gradlePath, gradle);

console.log(`Android project customised (versionName ${pkg.version}, versionCode ${versionCode}).`);
