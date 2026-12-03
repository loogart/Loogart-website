# Frankie & Nano — Mes petits exercices

French Grade 2 maths and sentence practice. This folder is the complete standalone website: `index.html` and every asset sit together, so it can be hosted directly at `/frankie-nano/` or as a separate site. No ChatGPT login, API keys, server code, build step or third-party assets are needed.

## Live address\n\nhttps://loogart.com/frankie-nano/\n\nPublished by the existing GitHub Pages setup in `loogart/Loogart-website`, from the `master` branch. Future changes in this folder publish through the same setup.\n\n## Host this folder

Upload this entire folder to an HTTPS web host, or publish it through your repository’s existing static hosting. Keep all files together. If the repository is already served from its root, the app will be available at the existing site address followed by `/frankie-nano/`.

The app itself has no login. Any access restrictions must be disabled in your hosting provider for children to open the link directly. Use HTTPS so installation and offline support work on iPad.

## Install on iPad

1. Open the public app URL in Safari.
2. Wait for **Prêt hors connexion** at the bottom.
3. Tap **Share → Add to Home Screen → Add**.
4. Open the home-screen app once while online and wait for **Prêt hors connexion** before using it offline.

## Profiles and progress

Choose a child at the top. Rename profiles through **Mes progrès → Mes profils**. Progress stays on each device and does not sync automatically. Use **Sauvegarder les profils** and **Restaurer une sauvegarde** to move or back up progress. Restoring asks before replacing the device’s existing profiles.

The earlier ChatGPT-hosted version and this standalone copy have separate progress. Export profiles from the earlier app and import them here if needed. No child records or progress are included in this repository.

## Run locally

From this folder, run:

```sh
python3 -m http.server 8080
```

Then open http://localhost:8080. Stop with Control-C. A tablet cannot use the computer’s localhost; host the files over HTTPS for tablet use. Opening `index.html` directly as a file will not work.

## Tests

With Node.js 20 or newer:

```sh
npm test
```

Six tests cover regrouping, borrowing through zeros, multiplication/division groups, random problem ranges, French text normalization and offline assets. No dependency installation is required.

## Maintain

Edit the included files directly. Increase the version in `sw.js` when publishing changes so installed copies refresh their offline assets. All asset URLs and the web app’s manifest use relative paths, including when served from `/frankie-nano/`.

Open writing checks capital letters, ending punctuation and a minimum of three words. An adult should review spelling, grammar and meaning. French read-aloud depends on an available device voice.
