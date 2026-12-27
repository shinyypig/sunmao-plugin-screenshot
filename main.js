// Screenshot: press the hot key (cmd+shift+2 by default) and the screen
// freezes. The window under the pointer lights up, or the whole display
// where there is no window.
//
// - Double-click to copy a picture of it right away.
// - Click to keep it on screen, draw on it, and then save or copy it.
// - Drag to choose a rectangle instead, then drag its edges to resize it.
// - A right click goes back a step, Escape cancels.

sunmao.settings.bindHotkey("hotkey", async () => {
  try {
    const result = await sunmao.screenshot.capture({
      shadow: sunmao.settings.get("shadow"),
    });
    if (!result) return; // cancelled

    const { action, image } = result;
    if (action === "save") {
      await sunmao.image.save(image, { directory: sunmao.settings.get("saveTo") });
    } else {
      sunmao.clipboard.writeImage(image);
    }
    sunmao.image.release(image);

    if (sunmao.settings.get("showHud")) {
      sunmao.ui.hud(
        action === "save" ? sunmao.translate("Screenshot saved") : sunmao.translate("Copied to clipboard")
      );
    }
  } catch (error) {
    console.error(error);
    sunmao.ui.hud(error.userMessage ?? error.message);
  }
});
