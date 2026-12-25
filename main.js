// cmd+shift+2  select a region and copy it
// cmd+shift+3  select a region and pin it on screen
// cmd+shift+4  select a region and copy the text in it
//
// macOS itself uses cmd+shift+3 and cmd+shift+4 for its own screenshots. Turn
// those off in System Settings > Keyboard > Keyboard Shortcuts > Screenshots,
// or change the combos here.

onHotkey("cmd+shift+2", async () => {
  const image = await sunmao.screenshot.selectRegion();
  if (!image) return; // cancelled
  sunmao.clipboard.writeImage(image);
  sunmao.image.release(image);
  sunmao.ui.hud("Copied to clipboard");
});

onHotkey("cmd+shift+3", async () => {
  const image = await sunmao.screenshot.selectRegion();
  if (!image) return;
  sunmao.ui.pin(image);
});

onHotkey("cmd+shift+4", async () => {
  const image = await sunmao.screenshot.selectRegion();
  if (!image) return;
  const { text } = await sunmao.ocr.recognize(image);
  sunmao.image.release(image);
  if (text === "") {
    sunmao.ui.hud("No text found");
    return;
  }
  sunmao.clipboard.writeText(text);
  sunmao.ui.hud("Text copied");
});

// Registers a hot key whose action may fail: the user sees why, and one combo
// that is already taken does not keep the others from working.
function onHotkey(combo, action) {
  try {
    sunmao.hotkey.register(combo, () => {
      action().catch((error) => {
        console.error(combo, error);
        sunmao.ui.hud(error.message);
      });
    });
  } catch (error) {
    console.error(`could not register ${combo}:`, error);
  }
}
