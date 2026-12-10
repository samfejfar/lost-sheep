// =============================================================
// The Lost Sheep - Theme Packs
// -------------------------------------------------------------
// Each pack is a themed group of prompts. A pack round picks 7
// of them at random, so packs should have 12 or more prompts.
//
//   "id":          short name, no spaces
//   "title":       shown on the pack card
//   "description": one line shown on the pack card
//   "premium":     false for now. true shows "Coming soon" and
//                  locks the pack (for a future paid tier).
//   "prompts":     prompt ids from prompts.js
//
// Prompts can be shared with the Daily Walk, or marked
// "packOnly": true in prompts.js so they appear ONLY in packs.
//
// Run check_prompts.py after editing this file.
// =============================================================

const PACKS = [
  {
    "id": "lewis-and-books",
    "title": "C.S. Lewis & Christian Books",
    "description": "Narnia, the Space Trilogy, the Inklings, Bunyan, Luther, and more.",
    "premium": false,
    "prompts": [
      "space-trilogy",
      "till-we-have-faces",
      "great-divorce",
      "narnia-places",
      "lewis-life",
      "bunyan-works",
      "luther-works",
      "cs-lewis-books",
      "narnia-characters",
      "screwtape-characters",
      "inklings",
      "pilgrims-progress",
      "bonhoeffer-books"
    ]
  }
];
