# EY Interview Studybook — offline web app

This is a standalone Progressive Web App (PWA). All code and general study
content are included. No build tools, dependencies, server, database,
subscription or API key are required.

**Privacy: this ZIP is the general studybook. Do not upload your separate
`EY_Private_Study_Content_DO_NOT_UPLOAD.json` or a progress backup to GitHub.**
Public Pages websites are visible to anyone. Personal material is loaded
locally on your phone, not published with the app. The app has no account
authentication or encrypted vault.

## Upload to GitHub Pages

1. Sign in at https://github.com/ and open https://github.com/new.
2. Create a **public** repository named `ey-studybook`. Leave it empty.
3. Extract this ZIP. On the repository page click **uploading an existing
   file** (or **Add file → Upload files**).
4. Upload the **files inside the extracted folder**, not the ZIP or enclosing
   folder. Ensure `index.html`, `sw.js`, `manifest.webmanifest`, all JavaScript,
   CSS, and three PNG icons are at the root of the repository. The hidden
   `.nojekyll` file is optional with these filenames. Commit to `main`.
5. Go to **Settings → Pages → Build and deployment**. Choose **Deploy from a
   branch**, `main`, and `/ (root)`, then Save.
6. Wait until the Pages section shows the live link. It will normally look
   like `https://YOUR-USERNAME.github.io/ey-studybook/`. Open the actual link
   from Settings → Pages, and wait until “Ready offline” appears.

## Install on your iPhone

1. Open the live link in Safari while connected to the internet.
2. Tap Share (square with arrow) → Add to Home Screen. Enable **Open as Web
   App** if shown, then tap Add.
3. Open the new Studybook home-screen icon while still online.
4. Wait until “Ready offline” appears. If it says reload, reopen the app
   while online.
5. Open the app's **Offline & private content** page. From the file picker,
   select the separate private JSON you downloaded into Files/iCloud Drive.
   You can import it offline once the app is cached. It restores all original
   personalised study content. Do not upload it to GitHub.
6. Switch on airplane mode and turn Wi-Fi off. Quit and reopen Studybook.
   Open a chapter and try a flashcard. If it works, you're ready for the train.

## Other devices

On Android, open the live website in Chrome and use the browser's **Install
app** or **Add to Home screen** option. On desktop, use the browser's install
option if available. Offline use requires a supported browser and secure
origin (HTTPS or localhost).

## How the project works

- `index.html`: mobile and desktop shell.
- `style.css`: responsive design and print styles.
- `data.js`: general revision content (40 chapters, 300 topics, 115 cards,
  32 knowledge questions and public source links).
- `local-data.js`: validates and imports optional private content locally.
- `app.js`: study packs, search, bookmarks, flashcards, quiz, notebook,
  local progress and import/export controls.
- `pwa.js`: registers the service worker and reports offline readiness.
- `sw.js`: precaches local assets and serves them from the device offline.
- `manifest.webmanifest` and PNG files: installation metadata and app icons.

No fonts, scripts or images are loaded from third parties. Source-reading
links go to external websites and require internet. The notes summarise
public sources, with historic statistics and illustrative examples; review
original sources for updates. Personal content is based on the original
studybook and has not been newly fact-checked for this export.

## Backup and maintenance

From **Offline & private content**, export a JSON progress backup. Restore
it later using the same screen. Existing notes from the earlier hosted
studybook do not automatically transfer because browser storage is scoped to
the website. If needed, export its notebook before switching.

Local content is not encrypted or synced between devices; clearing website
data, storage eviction or uninstalling may remove it. Keep private files and
backups in a secure location. Do not store restricted employer or client
materials. If hosting confidential content, use a properly authenticated,
private hosting solution instead.

When updating the hosted code, edit the files and increment `VERSION` in
`sw.js` (e.g. v1 → v2) in the same commit. Reopen the app while online, and
reload if needed after the new cache is ready. Do not change the base path or
content IDs if you want existing device progress to remain available.
