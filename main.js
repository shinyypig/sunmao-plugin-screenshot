// Screenshot: press the hot key (cmd+shift+2 by default) and the screen
// dims. The window under the pointer lights up.
//
// - Click to capture that window, all of it, even where it is covered.
// - Drag to capture a rectangle instead.
// - Escape or a right click cancels.
//
// The picture goes to the clipboard, and to a file too if the settings say so.

sunmao.settings.bindHotkey("hotkey", async () => {
  try {
    const image = await sunmao.screenshot.select({
      shadow: sunmao.settings.get("shadow"),
    });
    if (!image) return; // cancelled

    sunmao.clipboard.writeImage(image);
    const directory = sunmao.settings.get("saveTo");
    if (directory) await sunmao.image.save(image, { directory });
    sunmao.image.release(image);

    if (sunmao.settings.get("showHud")) {
      sunmao.ui.hud(directory ? "Copied and saved" : "Copied to clipboard");
    }
  } catch (error) {
    console.error(error);
    sunmao.ui.hud(error.message);
  }
});
