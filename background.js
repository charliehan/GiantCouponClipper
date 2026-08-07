chrome.action.onClicked.addListener(async (tab) => {
  // Ensure we only run on the GIANT coupon page
  if (!tab.url || !tab.url.includes("giantfoodstores.com/savings/coupons")) {
    console.log("Please navigate to the GIANT coupons page first.");
    return;
  }

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: backgroundAutoClip
  });
});

// This function runs entirely inside the target tab context
async function backgroundAutoClip() {
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  console.log("🚀 Background coupon clipper running...");

  let run = true;

  while (run) {
    // Find all unclipped coupon buttons (GIANT uses a specific coupon card markup with an add/clip icon button)
    const clipButtons = Array.from(document.querySelectorAll('button')).filter((btn) => {
      const text = btn.innerText.trim().toLowerCase();
      // Matches standard text variations or accessibility labels for clipping
      return (text.includes('clip') || btn.querySelector('svg')) && !btn.disabled && !text.includes('clipped');
    });

    for (const btn of clipButtons) {
      // Avoid clicking already clipped items or non-coupon buttons
      if (btn.innerText.toLowerCase() !== 'clipped') {
        btn.click();
        await delay(300);
      }
    }

    // Scroll down to load more content
    window.scrollTo(0, document.body.scrollHeight);
    await delay(1500);

    // Look for the "Show More" or "Load More" button
    const showMoreBtn = Array.from(document.querySelectorAll('button, a')).find((el) => {
      const text = el.innerText.trim().toLowerCase();
      return text === 'show more' || text === 'load more' || text.includes('show more');
    });

    if (showMoreBtn && showMoreBtn.offsetParent !== null) {
      showMoreBtn.click();
      await delay(3500); // Give extra time for new items to fetch and render
    } else {
      run = false;
      console.log("✅ All coupons processed.");
    }
  }
}