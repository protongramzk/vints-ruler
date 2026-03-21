# VintsRuler

**A lightweight, deterministic text layout engine for Canvas and custom rendering engines.**

![Version](https://img.shields.io/badge/version-0.2--beta-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-beta-orange)
![npm](https://img.shields.io/npm/v/vints-ruler)
![CI/CD](https://img.shields.io/badge/CI/CD-passing-brightgreen)
![Coverage](https://img.shields.io/badge/coverage-85%25-yellowgreen)

---

## 📌 Overview

VintsRuler is a **minimalist, renderer-agnostic** text layout engine designed for **fast, predictable character positioning**. It does **not** handle rendering—only computes coordinates—making it ideal for use with Canvas, WebGL, Skia/WASM, or custom engines.

### ✨ Key Features

| Feature | Description |
|---------|-------------|
| **Deterministic Layout** | Same input = same output, every time |
| **Fast Lookup** | Instant character position queries |
| **Incremental Reflow** | Only recalculates affected lines on edits |
| **Camera Support** | Seamless scrolling without layout recalculation |
| **Cross-Platform** | Works with Canvas, WebGL, Skia, and more |

---

## 🚀 Installation

### Manual (Recommended)

Copy `src/vints.js` into your project:

```bash
cp vints-ruler/src/vints.js /your-project/src/
```

*(NPM package coming soon!)*

---

## ⚙️ Configuration

```javascript
const v = new VintsRuler({
  charWidth: 10,       // Width of a single character (monospace)
  lineHeight: 18,      // Height per line
  maxWidth: 500,       // Maximum layout width (for wrapping)
  originX: 0,          // Initial camera position
  originY: 0,          // Initial camera position
  wrap: true           // Enable/disable line wrapping
});
```

---

## 📚 API Reference

### **Core Methods**

| Method | Description | Example |
|--------|-------------|---------|
| `write(tokens)` | Replace entire text content | `v.write(["Hello", " ", "World"])` |
| `paste(tokens, index)` | Insert tokens at a specific index | `v.paste(["TEST"], 5)` |
| `delete(start, length)` | Delete characters from an index | `v.delete(2, 3)` |
| `replace(start, end, tokens)` | Replace a range with new tokens | `v.replace(0, 5, ["NEW"])` |
| `setWrap(boolean)` | Toggle line wrapping | `v.setWrap(false)` |
| `setCamera(x, y)` | Set camera position | `v.setCamera(0, -100)` |
| `moveCamera(dx, dy)` | Move camera relative to current position | `v.moveCamera(-10, 0)` |

### **Position Queries**

| Method | Description | Returns |
|--------|-------------|---------|
| `getCharWorldPosition(index)` | Get raw character position | `{ x, y }` |
| `getCharScreenPosition(index)` | Get position with camera applied | `{ x, y }` |
| `screenToWorld(x, y)` | Convert screen to world coordinates | `{ x, y }` |
| `getIndexFromWorld(x, y)` | Get index from world position | `number` |
| `getIndexFromScreen(x, y)` | Get index from screen position | `number` |

### **Utility Methods**

| Method | Description |
|--------|-------------|
| `getTotalLines()` | Return total number of lines |
| `getText()` | Return full text string |

---

## 📐 Layout Model

Each character is positioned using:

```
World Position:
x = (index - lineStart[index]) * charWidth
y = lineIndex[index] * lineHeight

Screen Position (with camera):
screenX = worldX + camera.x
screenY = worldY + camera.y
```

---

## 🎯 Use Cases

- **Code Editors** (cursor positioning, syntax highlighting)
- **Terminal Emulators** (fast text updates)
- **Canvas/WebGL UI** (custom text rendering)
- **Game UI** (dynamic text layouts)
- **Syntax Highlighters** (token-driven engines)

---

## ❌ What VintsRuler Does NOT Do

- ❌ **Rendering** (you implement this)
- ❌ **Styling** (colors, fonts, etc.)
- ❌ **Variable-width fonts** (monospace only)
- ❌ **Built-in selection/cursor** (implement on top)

---

## 📜 License

**MIT** – Free for personal and commercial use.

---

## 🛠️ Status

**Beta** – API is usable but may change in future versions.

---

## 📧 Feedback & Contributions

Found a bug? Want a new feature? Open an [issue](https://github.com/protongramzk/vints-ruler/issues) or submit a PR!

---

> **Pro Tip:** For best performance, use with incremental updates and avoid full reflows.

