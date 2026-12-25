// Three hot keys, chosen in the plugin's settings. Each lets the user select
// a region of the screen, and then
//
// - copies the picture  (cmd+shift+2 by default)
// - pins it on screen   (cmd+shift+1)
// - copies its text     (cmd+shift+0)

bind("copyHotkey", (image) => {
  sunmao.clipboard.writeImage(image);
  confirm("Copied to clipboard");
});

bind("pinHotkey", (image) => {
  sunmao.ui.pin(image);
});

bind("textHotkey", async (image) => {
  // A setting holds one value, so each choice is a comma-separated list.
  const languages = sunmao.settings.get("languages").split(",");
  const { text } = await sunmao.ocr.recognize(image, { languages });
  if (text === "") {
    sunmao.ui.hud("No text found");
    return;
  }
  sunmao.clipboard.writeText(text);
  confirm("Text copied");
});

// Runs `action` with the selected region whenever the hot key in the setting
// `key` is pressed. If something fails, the user sees why.
function bind(key, action) {
  sunmao.settings.bindHotkey(key, async () => {
    try {
      const image = await sunmao.screenshot.selectRegion();
      if (!image) return; // cancelled
      await action(image);
      sunmao.image.release(image);
    } catch (error) {
      console.error(key, error);
      sunmao.ui.hud(error.message);
    }
  });
}

function confirm(message) {
  if (sunmao.settings.get("showHud")) sunmao.ui.hud(message);
}
