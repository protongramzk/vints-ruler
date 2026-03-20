class VintsRuler {
  constructor(cfg = {}) {
    this.charWidth  = cfg.charWidth  ?? 10
    this.lineHeight = cfg.lineHeight ?? 18
    this.maxWidth   = cfg.maxWidth   ?? 600
    this.wrap       = cfg.wrap       ?? true

    this.camera = { x: cfg.originX ?? 0, y: cfg.originY ?? 0 }

    this.text       = ""
    this.lineStart  = []
    this.lineIndex  = []
    this.rowToStart = []
    this.totalLines = 0
  }

  // ─────────────────────────── API ───────────────────────────

  write(tokens) {
    this.text = tokens.join("")
    this._fullReflow()
  }

  replace(start, end, tokens) {
    this.text = this.text.slice(0, start) + tokens.join("") + this.text.slice(end)
    this._reflowFrom(start)
  }

  paste(tokens, index)   { this.replace(index, index, tokens) }
  delete(start, len = 1) { this.replace(start, start + len, []) }

  setWrap(v) {
    if (this.wrap === v) return
    this.wrap = v
    this._fullReflow()
  }

  setCamera(x, y)    { this.camera.x = x;  this.camera.y = y }
  moveCamera(dx, dy) { this.camera.x += dx; this.camera.y += dy }

  getText()       { return this.text }
  getTotalLines() { return this.totalLines }

  // ─────────────────────────── REFLOW ───────────────────────────

  _fullReflow() {
    const len = this.text.length
    this.lineStart  = new Array(len)
    this.lineIndex  = new Array(len)
    this.rowToStart = []
    this._reflowFrom(0)
  }

  _reflowFrom(fromIdx) {
    const { text, wrap } = this
    const len = text.length
    const cpl = wrap ? Math.max(1, Math.floor(this.maxWidth / this.charWidth)) : Infinity

    this.lineStart.length = len
    this.lineIndex.length = len

    let row       = 0
    let lineStart = 0
    let col       = 0

    if (fromIdx > 0) {
      const prev = fromIdx - 1
      row       = this.lineIndex[prev]
      lineStart = this.lineStart[prev]
      col       = prev - lineStart + 1

      if (text[prev] === "\n") {
        row++; lineStart = fromIdx; col = 0
      } else if (wrap && col >= cpl) {
        row++; lineStart = fromIdx; col = 0
      }
    }

    this.rowToStart.length = row

    for (let i = fromIdx; i < len; i++) {
      if (this.rowToStart.length === row) this.rowToStart[row] = i

      this.lineStart[i] = lineStart
      this.lineIndex[i] = row

      if (text[i] === "\n") {
        row++; lineStart = i + 1; col = 0
      } else {
        col++
        if (wrap && col >= cpl) {
          row++; lineStart = i + 1; col = 0
        }
      }
    }

    this.totalLines = len === 0 ? 0 : this.lineIndex[len - 1] + 1
  }

  // ─────────────────────────── WORLD ───────────────────────────

  /** Pure world coords — no camera applied. */
  getCharWorldPosition(i) {
    if (i < 0 || i >= this.text.length) return null
    return {
      x: (i - this.lineStart[i]) * this.charWidth,
      y: this.lineIndex[i]       * this.lineHeight
    }
  }

  // ─────────────────────────── SCREEN ───────────────────────────

  /** World coords + camera offset. */
  getCharScreenPosition(i) {
    const w = this.getCharWorldPosition(i)
    if (!w) return null
    return { x: w.x + this.camera.x, y: w.y + this.camera.y }
  }

  // ─────────────────────────── HIT TEST ───────────────────────────

  screenToWorld(x, y) {
    return { x: x - this.camera.x, y: y - this.camera.y }
  }

  /** O(1) lookup via rowToStart map. */
  getIndexFromWorld(x, y) {
    const row = Math.floor(y / this.lineHeight)
    const col = Math.floor(x / this.charWidth)
    if (row < 0) return 0

    const start = this.rowToStart[row] ?? this.text.length
    return Math.max(0, Math.min(this.text.length, start + col))
  }

  getIndexFromScreen(x, y) {
    const w = this.screenToWorld(x, y)
    return this.getIndexFromWorld(w.x, w.y)
  }
}

