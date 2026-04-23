# Android Export

The first Android release is a Progressive Web App (PWA). Android users install it from Chrome and
it opens from the home screen like an app.

## What Is Included

- `discipline.html`
- `privacy.html`
- `discipline.css`
- `discipline.js`
- `discipline-quotes.js`
- `discipline-manifest.json`
- `discipline-sw.js`
- `discipline-icon.svg`
- `discipline-icon-192.png`
- `discipline-icon-512.png`

## User Install Steps

1. Open the HTTPS website on Android Chrome.
2. Tap `Install` if the button appears inside the app.
3. If the button does not appear, open Chrome menu and choose `Install app` or `Add to Home screen`.
4. Open `Reset30` from the Android home screen.

The app saves progress on the device by default. Sync is optional and manual.

## Developer Export Steps

Run:

```bash
python3 generate_discipline_icons.py
python3 export_android_pwa.py
```

The zip file will be created at:

```text
dist/discipline-reset-android-pwa.zip
```

Upload those files to an HTTPS host. The app will not install properly from plain HTTP except on
localhost during testing.

## Before Sharing With Android Users

- Run `python3 -m unittest test_discipline_release.py`.
- Serve the app over HTTPS.
- Open `/discipline.html` in Android Chrome.
- Confirm the `Install` button appears or Chrome menu offers `Install app`.
- Install it and reopen from the home screen.
- Confirm local progress survives closing and reopening the app.
- Confirm Sync remains manual.

## Later Play Store Option

If you want Google Play distribution later, wrap this hosted PWA as a Trusted Web Activity (TWA)
or Capacitor app and publish an Android App Bundle (`.aab`). That is a second step after the hosted
PWA is stable.
