![VrBanner](assets/banner.png)
VintsRuler

Lightweight text layout engine for deterministic character positioning.

""version" (https://img.shields.io/badge/version-0.2--beta-blue)"
""license" (https://img.shields.io/badge/license-MIT-green)"
""status" (https://img.shields.io/badge/status-beta-orange)"

---

Overview

VintsRuler is a minimal text layout engine designed to calculate character positions with predictable and fast performance.

It does not handle rendering. It only computes coordinates.

The goal is to provide a reusable layout core that works across:

- Canvas
- WebGL
- Skia / WASM
- Custom rendering engines

---

Core Principles

- Deterministic layout (same input = same output)
- Fast character position lookup
- Incremental reflow (partial recalculation on edits)
- Renderer-agnostic
- Camera-based scrolling (no layout recalculation on scroll)

---

Installation

Manual (recommended for now):

copy src/vints.js into your project

---

Basic Usage

const v = new VintsRuler({
  charWidth: 10,
  lineHeight: 18,
  maxWidth: 500
})

v.write(["HELLO WORLD"])

const pos = v.getCharScreenPosition(0)
// { x, y }

---

Configuration

new VintsRuler({
  charWidth: number,
  lineHeight: number,
  maxWidth: number,
  originX?: number,
  originY?: number,
  wrap?: boolean
})

Fields

- "charWidth"
  Width of a single character (monospace)

- "lineHeight"
  Height per line

- "maxWidth"
  Maximum layout width (used for wrapping)

- "originX", "originY"
  Initial camera position

- "wrap"
  Enable or disable line wrapping (default: true)

---

API Reference

write(tokens)

Replace entire text content.

v.write(["HELLO", " ", "WORLD"])

---

paste(tokens, index)

Insert tokens at a specific character index.

v.paste(["TEST"], 5)

---

delete(start, length = 1)

Delete characters from a given index.

v.delete(2, 3)

---

replace(start, end, tokens)

Replace a range with new tokens.

v.replace(0, 5, ["NEW"])

---

setWrap(boolean)

Enable or disable wrapping.

v.setWrap(false)

---

setCamera(x, y)

Set camera position directly.

v.setCamera(0, -100)

---

moveCamera(dx, dy)

Move camera relative to current position.

v.moveCamera(-10, 0)

---

getCharWorldPosition(index)

Get character position in world space.

v.getCharWorldPosition(10)
// { x, y }

---

getCharScreenPosition(index)

Get character position with camera applied.

v.getCharScreenPosition(10)
// { x, y }

---

screenToWorld(x, y)

Convert screen coordinates to world coordinates.

v.screenToWorld(100, 200)

---

getIndexFromWorld(x, y)

Get character index from world position.

v.getIndexFromWorld(50, 20)

---

getIndexFromScreen(x, y)

Get character index from screen position.

v.getIndexFromScreen(120, 80)

---

getTotalLines()

Return total number of lines.

v.getTotalLines()

---

getText()

Return full text string.

v.getText()

---

Layout Model

Each character is mapped using:

x = (index - lineStart[index]) * charWidth
y = lineIndex[index] * lineHeight

With camera:

screenX = worldX + camera.x
screenY = worldY + camera.y

---

Wrap vs NoWrap

Wrap (default)

Text automatically moves to the next line when reaching maxWidth.

NoWrap

v.setWrap(false)

All characters remain on a single line.

---

Incremental Reflow

On edit operations (insert, delete, replace), layout recalculation only occurs from the affected index to the right.

This avoids full recomputation and improves performance on large texts.

---

Use Cases

- Code editors
- Terminal emulators
- Canvas-based UI systems
- Game UI text rendering
- Custom text engines
- Syntax highlighters (token-driven)

---

What VintsRuler Does Not Do

- No rendering
- No styling (color, font, etc.)
- No variable-width font support
- No built-in selection or cursor

These are expected to be implemented on top of the engine.

---

Status

Beta.

API is usable but may change.

---

License

MIT
