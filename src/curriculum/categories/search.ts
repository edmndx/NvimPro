import type { Lesson } from "../schema";

const lessons = [
  {
    "group": "Search",
    "id": "search-forward-back",
    "title": "Search",
    "eyebrow": "Search",
    "summary": "In Normal mode, type /pattern to search forward or ?pattern to search backward, then press Enter.",
    "detail": "In Normal mode, type /pattern to search forward or ?pattern to search backward, then press Enter.",
    "keys": [
      "/",
      "?"
    ],
    "task": "Search forward for config, then backward for const.",
    "sequence": "/config<Enter>?const<Enter>",
    "code": [
      "function getConfig() {",
      "  const config = loadConfig();",
      "  config.theme = 'onedark';",
      "  return config;",
      "}"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Search forward for config, then backward for const. · repetition 1 of 3",
        "code": [
          "function getConfig() {",
          "  const config = loadConfig();",
          "  config.theme = 'onedark';",
          "  return config;",
          "}"
        ]
      },
      {
        "goal": "Search forward for config, then backward for const. · repetition 2 of 3",
        "code": [
          "function getConfig() {",
          "  const config = loadConfig();",
          "  config.theme = 'dark';",
          "  return config;",
          "}"
        ]
      },
      {
        "goal": "Search forward for config, then backward for const. · repetition 3 of 3",
        "code": [
          "function getConfig() {",
          "  const config = { theme: true };",
          "  config.theme = false;",
          "  return config;",
          "}"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "Search forward for config, then backward for const.",
      "cursor": [
        2,
        2
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Compose the command from: /, ?."
      ],
      "success": "Search produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": "/",
        "description": "Type /config and press Enter to search forward from the cursor.",
        "sequence": "/config<Enter>"
      },
      {
        "key": "?",
        "description": "Type ?const and press Enter to search backward from the cursor.",
        "sequence": "?const<Enter>"
      }
    ]
  },
  {
    "group": "Search",
    "id": "repeat-search",
    "title": "Repeat Search",
    "eyebrow": "Search",
    "summary": "After a search, n repeats in that direction and N reverses it. After ?pattern, n goes backward and N goes forward.",
    "detail": "After a search, n repeats in that direction and N reverses it. After ?pattern, n goes backward and N goes forward.",
    "keys": [
      "n",
      "N"
    ],
    "task": "Repeat the seeded forward search for config with n, then return with N.",
    "sequence": "nN",
    "code": [
      "function getConfig() {",
      "  const config = loadConfig();",
      "  config.theme = 'onedark';",
      "  return config;",
      "}"
    ],
    "tip": "The practice buffer starts with config as the previous forward search. Use /config then Enter to establish it in your own editor.",
    "drills": [
      {
        "goal": "Repeat the seeded forward search for config with n, then return with N. · repetition 1 of 3",
        "code": [
          "function getConfig() {",
          "  const config = loadConfig();",
          "  config.theme = 'onedark';",
          "  return config;",
          "}"
        ]
      },
      {
        "goal": "Repeat the seeded forward search for config with n, then return with N. · repetition 2 of 3",
        "code": [
          "function getConfig() {",
          "  const config = loadConfig();",
          "  config.theme = 'dark';",
          "  return config;",
          "}"
        ]
      },
      {
        "goal": "Repeat the seeded forward search for config with n, then return with N. · repetition 3 of 3",
        "code": [
          "function getConfig() {",
          "  const config = { theme: true };",
          "  config.theme = false;",
          "  return config;",
          "}"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "Repeat the seeded forward search for config with n, then return with N.",
      "cursor": [
        2,
        2
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Compose the command from: n, N."
      ],
      "success": "Repeat Search produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": "n",
        "description": "Repeat the seeded config search in its forward direction.",
        "sequence": "n"
      },
      {
        "key": "N",
        "description": "Repeat the seeded config search in the opposite direction.",
        "sequence": "N"
      }
    ]
  },
  {
    "group": "Search",
    "id": "quick-word-search",
    "title": "Quick Word Search",
    "eyebrow": "Search",
    "summary": "Place the cursor on a word in Normal mode. * finds the next whole-word match and # finds the previous one.",
    "detail": "Place the cursor on a word in Normal mode. * finds the next whole-word match and # finds the previous one.",
    "keys": [
      "*",
      "#"
    ],
    "task": "Search the current word forward and backward.",
    "sequence": "*#",
    "code": [
      "function getConfig() {",
      "  const config = loadConfig();",
      "  config.theme = 'onedark';",
      "  return config;",
      "}"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Search the current word forward and backward. · repetition 1 of 3",
        "code": [
          "function getConfig() {",
          "  const config = loadConfig();",
          "  config.theme = 'onedark';",
          "  return config;",
          "}"
        ]
      },
      {
        "goal": "Search the current word forward and backward. · repetition 2 of 3",
        "code": [
          "function getConfig() {",
          "  const config = loadConfig();",
          "  config.theme = 'dark';",
          "  return config;",
          "}"
        ]
      },
      {
        "goal": "Search the current word forward and backward. · repetition 3 of 3",
        "code": [
          "function getConfig() {",
          "  const config = { theme: true };",
          "  config.theme = false;",
          "  return config;",
          "}"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "Search the current word forward and backward.",
      "cursor": [
        2,
        2
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Compose the command from: *, #."
      ],
      "success": "Quick Word Search produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": "*",
        "description": "Search forward for the complete word under the cursor.",
        "sequence": "*"
      },
      {
        "key": "#",
        "description": "Search backward for the complete word under the cursor.",
        "sequence": "#"
      }
    ]
  },
  {
    "group": "Search",
    "id": "search-review",
    "title": "Search Review",
    "eyebrow": "Search",
    "summary": "Combine explicit searches, repeat motions, and searches for the current word.",
    "detail": "Combine explicit searches, repeat motions, and searches for the current word.",
    "keys": [
      "/",
      "?",
      "n",
      "N",
      "*",
      "#"
    ],
    "task": "Review forward and backward searches, repetition in both directions, and whole-word searches.",
    "sequence": "/config<Enter>nN*#",
    "code": [
      "function getConfig() {",
      "  const config = loadConfig();",
      "  config.theme = 'onedark';",
      "  return config;",
      "}"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Review forward and backward searches, repetition in both directions, and whole-word searches. · repetition 1 of 3",
        "code": [
          "function getConfig() {",
          "  const config = loadConfig();",
          "  config.theme = 'onedark';",
          "  return config;",
          "}"
        ]
      },
      {
        "goal": "Review forward and backward searches, repetition in both directions, and whole-word searches. · repetition 2 of 3",
        "code": [
          "function getConfig() {",
          "  const config = loadConfig();",
          "  config.theme = 'dark';",
          "  return config;",
          "}"
        ]
      },
      {
        "goal": "Review forward and backward searches, repetition in both directions, and whole-word searches. · repetition 3 of 3",
        "code": [
          "function getConfig() {",
          "  const config = { theme: true };",
          "  config.theme = false;",
          "  return config;",
          "}"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "Review forward and backward searches, repetition in both directions, and whole-word searches.",
      "cursor": [
        2,
        2
      ],
      "hints": [
        "Begin with /.",
        "Use only the keys introduced in Search.",
        "Compose the command from: /, n, N, *, #."
      ],
      "success": "Search Review produced the requested buffer and cursor state."
    },
    "reviewOnly": true,
    "reviewItems": [
      {
        "key": "/",
        "description": "Type /config and press Enter to search forward from the cursor.",
        "sequence": "/config<Enter>"
      },
      {
        "key": "?",
        "description": "Type ?const and press Enter to search backward from the cursor.",
        "sequence": "?const<Enter>"
      },
      {
        "key": "n",
        "description": "Type /config and press Enter, then press n to repeat in the forward direction.",
        "sequence": "/config<Enter>n"
      },
      {
        "key": "N",
        "description": "Type /config and press Enter, then press N to repeat in the opposite direction.",
        "sequence": "/config<Enter>N"
      },
      {
        "key": "*",
        "description": "Search forward for the word under the cursor.",
        "sequence": "*"
      },
      {
        "key": "#",
        "description": "Search backward for the word under the cursor.",
        "sequence": "#"
      }
    ]
  }
] satisfies readonly Lesson[];

export default lessons;
