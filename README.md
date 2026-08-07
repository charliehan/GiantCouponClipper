# GIANT Coupon Auto-Clipper Chrome Extension

A lightweight Chrome extension designed to automatically scroll, click "Show More", and clip all available digital coupons on [GIANT](https://giantfoodstores.com/savings/coupons/browse), even when the tab is running in the background.

## Features

* **Automated Clipping:** Locates and clicks all unclipped "Clip Coupon" buttons.
* **Pagination Handling:** Scrolls to the bottom of the page and automatically clicks the "Show More" button until all coupons are revealed and clipped.
* **Background Support:** Uses a background service worker via Chrome's scripting API to continue executing even if you switch to another tab or minimize the window.

---

## Load into Chrome

1. Open Google Chrome and navigate to `chrome://extensions/`.
2. Toggle on **Developer mode** in the top-right corner of the page.
3. Click **Load unpacked** in the top-left corner.
4. Select the local folder containing your extension files (`manifest.json` and `background.js`).
5. Go to the GIANT coupons page and click the extension icon in your Chrome toolbar to start clipping.

---

## How to Apply the Update

1. Go to `chrome://extensions/` in your browser.
2. Locate the **GIANT Coupon Auto-Clipper** extension in your list of installed extensions.
3. Click the **Reload** icon (the circular arrow) on the extension card to apply your code changes.
