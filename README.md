# PDF e-sign

Sign and date PDFs on your phone. Works fully offline once installed, and your files never leave your device: there is no server, no account and no upload.

**Open the app:** https://olsonre.github.io/pdf_esign/

## Install on Android (Pixel)

1. Open the link above in **Chrome**.
2. Tap **Install app** on the start screen, or use Chrome's **⋮** menu → **Add to Home screen** → **Install**.
3. Open **PDF e-sign** from your home screen. From then on it works in airplane mode.

## Using it

1. **Open** a PDF, or share one into the app: in Gmail, Files or Drive, tap **Share** → **PDF e-sign**.
2. **Sign**: draw with your finger or type your name and pick a style. Your signature is remembered on this phone only.
3. Tap the page to place it. Drag to move it; drag the blue dot to resize it.
4. **Date** adds today's date (5 formats, editable). **Text** adds anything else, such as a printed name or initials.
5. **Save PDF**: then **Download** saves it to Downloads, or **Share…** sends it to another app.

Undo is the curved arrow at the top. Use − / + to zoom.

## Notes

- The signature is placed as an image on the page, which is what most "sign and return" requests need. It is not a certificate-based digital signature with an audit trail.
- Password-protected or locked PDFs can't be signed.
- Updates: after changing any file, bump `VERSION` in `sw.js`. Installed phones pick up the new version the next time the app is opened while online, and use it from the launch after that.

## What's inside

Plain HTML/JS with no build step. `index.html` is the app, `sw.js` provides the offline cache, and `manifest.webmanifest` handles install and share-to-app. Bundled libraries are in `lib/`: [pdf.js](https://github.com/mozilla/pdf.js) 3.11.174 (Apache-2.0) for viewing and [pdf-lib](https://github.com/Hopding/pdf-lib) 1.17.1 (MIT) for writing. Bundled fonts are in `fonts/`: Great Vibes, Dancing Script and Caveat (SIL Open Font License). Their license files sit beside them.
