# UK VAT Quick Calc

Tiny browser extension (Manifest V3, Firefox 109+ and Chrome/Edge). Click the toolbar icon, type a price, and see net, VAT and gross at 20%, 5% or 0%. Works both ways: add VAT to a net price or strip it from a gross one.

- No network access, no tracking, no content scripts. Only the `storage` permission is declared (reserved for the paid tier).
- Free tier: all of the above. Paid upgrade (planned, via ExtensionPay): saved rates, invoice-ready copy.

## Install (developer mode)
- Firefox: `about:debugging` > This Firefox > Load Temporary Add-on > pick `manifest.json`.
- Chrome/Edge: `chrome://extensions` > Developer mode > Load unpacked > pick this folder.

## Package
Zip the folder contents (manifest.json, popup.html, popup.js, LICENSE) for store upload.

## Licence
MIT, see LICENSE.
