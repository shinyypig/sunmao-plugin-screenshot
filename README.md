# Screenshot

A plugin for [Sunmao](https://github.com/shinyypig/Sunmao), a macOS menu bar app that runs
small plugins.

Press the hot key, then double-click a window to copy a picture of it, or click it to draw on the picture first and choose between saving and copying.

<img src="https://raw.githubusercontent.com/shinyypig/Sunmao/main/docs/images/en/editor.jpg" width="720" alt="Drawing on a screenshot">

- A click on a window opens a toolbar with rectangle, arrow, pen, text and pixelate; a drag chooses an area, whose edges and corners can then be dragged to resize it; where there is no window, the whole display is taken.

## Settings

| Setting | Default |
| --- | --- |
| Take a screenshot | ⌘⇧2 |
| Save files | On the Desktop |
| Include the window's shadow | off |
| Confirm on screen | on |

## Install

In Sunmao: Settings, the + below the list, then `shinyypig/sunmao-plugin-screenshot`.

## Permissions

- `clipboardWrite`: write to the clipboard
- `hotkey`: global keyboard shortcuts
- `screenshot`: take pictures of what you pick (macOS: Screen Recording)
- `ui`: show its own interface

## Development

This repository is a copy of [`plugins/screenshot`](https://github.com/shinyypig/Sunmao/tree/main/plugins/screenshot)
in the main repository. Please send issues and pull requests there.

## License

MIT
