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
  },
  {
    "id": "life-of-jesus",
    "title": "Life of Jesus",
    "description": "The people he met, his titles, his teaching, his last week, and the empty tomb.",
    "premium": false,
    "prompts": [
      "people-who-met-jesus",
      "titles-of-jesus",
      "jesus-genealogy",
      "sermon-on-the-mount",
      "resurrection-appearances",
      "holy-week-events",
      "women-and-jesus",
      "parables-of-jesus",
      "miracles-of-jesus",
      "i-am-statements",
      "sayings-from-cross",
      "christmas-story",
      "passion-week-places"
    ]
  },
  {
    "id": "church-history",
    "title": "Church History & Restoration",
    "description": "Councils, Reformers, martyrs, revivals, and the Stone-Campbell story.",
    "premium": false,
    "prompts": [
      "church-councils",
      "restoration-places",
      "restoration-journals",
      "reformation-places",
      "reformation-events",
      "movement-founders",
      "reformation-martyrs",
      "protestant-reformers",
      "restoration-movement",
      "church-fathers",
      "great-awakening",
      "early-martyrs",
      "creeds-confessions"
    ]
  }
];
