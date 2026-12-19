import type { Lesson } from "../schema";

const lessons = [
  {
    "group": "Text Objects - Quotes",
    "id": "delete-inside-quotes",
    "title": "Delete Inside Quotes",
    "eyebrow": "Text Objects - Quotes",
    "summary": "di\" removes quoted content while retaining both quote marks.",
    "detail": "In Neovim, di\" works on a single line from inside a double-quoted string—or from earlier on that line by targeting the next quoted pair forward. Both quotes stay in place. Single quotes and backticks work the same way with di' and di`.",
    "keys": [
      "d",
      "i",
      "\""
    ],
    "task": "Practice delete inside quotes.",
    "sequence": "di\"",
    "code": [
      "const theme = \"replace-this-theme\";",
      "notify(\"production\");",
      "console.log(theme);"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Practice delete inside quotes. · repetition 1 of 3",
        "code": [
          "const theme = \"replace-this-theme\";",
          "notify(\"production\");",
          "console.log(theme);"
        ]
      },
      {
        "goal": "Practice delete inside quotes. · repetition 2 of 3",
        "code": [
          "notify(\"server started successfully\");",
          "apply(\"ready\");",
          "console.log(apply);"
        ]
      },
      {
        "goal": "Practice delete inside quotes. · repetition 3 of 3",
        "code": [
          "bindKey(\"findFiles\", picker);",
          "render(\"Find files\");",
          "console.log(render);"
        ]
      }
    ],
    "commonMistake": "Keep the order operator → inside/around → object. For example: d + i + w.",
    "challenge": {
      "instruction": "Practice delete inside quotes.",
      "cursor": [
        1,
        0
      ],
      "hints": [
        "Start in Normal mode on line 2; Neovim finds the quoted string on the same line.",
        "Type d, then i, then \" to clear inside the double quotes.",
        "Compose the command from: d, i, \"."
      ],
      "success": "Delete Inside Quotes produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": "d",
        "description": "Start the delete operator and wait for a quote text object.",
        "sequence": "di\""
      },
      {
        "key": "i",
        "description": "Select inside the quotes so both quote characters remain.",
        "sequence": "di\""
      },
      {
        "key": "\"",
        "description": "Target the double-quoted string on the current line with di\".",
        "sequence": "di\""
      }
    ]
  },
  {
    "group": "Text Objects - Quotes",
    "id": "delete-around-quotes",
    "title": "Delete Around Quotes",
    "eyebrow": "Text Objects - Quotes",
    "summary": "da\" removes quoted content, both quote marks, and adjacent whitespace when available.",
    "detail": "In Neovim, da\" works within one line and includes trailing whitespace when present. If none follows the closing quote, it includes leading whitespace when available.",
    "keys": [
      "d",
      "a",
      "\""
    ],
    "task": "Practice delete around quotes.",
    "sequence": "da\"",
    "code": [
      "const theme = \"replace-this-theme\";",
      "notify(\"production\");",
      "console.log(theme);"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Practice delete around quotes. · repetition 1 of 3",
        "code": [
          "const theme = \"replace-this-theme\";",
          "notify(\"production\");",
          "console.log(theme);"
        ]
      },
      {
        "goal": "Practice delete around quotes. · repetition 2 of 3",
        "code": [
          "notify(\"server started successfully\");",
          "apply(\"ready\");",
          "console.log(apply);"
        ]
      },
      {
        "goal": "Practice delete around quotes. · repetition 3 of 3",
        "code": [
          "bindKey(\"findFiles\", picker);",
          "render(\"Find files\");",
          "console.log(render);"
        ]
      }
    ],
    "commonMistake": "Keep the order operator → inside/around → object. For example: d + i + w.",
    "challenge": {
      "instruction": "Practice delete around quotes.",
      "cursor": [
        1,
        0
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Compose the command from: d, a, \"."
      ],
      "success": "Delete Around Quotes produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": "d",
        "description": "Start the delete operator and wait for a quote text object.",
        "sequence": "da\""
      },
      {
        "key": "a",
        "description": "Select around the quoted string, including both quotes and any adjacent space.",
        "sequence": "da\""
      },
      {
        "key": "\"",
        "description": "Remove the double-quoted string and its quotes with da\".",
        "sequence": "da\""
      }
    ]
  },
  {
    "group": "Text Objects - Quotes",
    "id": "change-inside-quotes",
    "title": "Change Inside Quotes",
    "eyebrow": "Text Objects - Quotes",
    "summary": "ci\" replaces quoted content while preserving the quotes.",
    "detail": "From inside double quotes—or from earlier on the same line—type ci\", enter the replacement, and press Esc. The existing opening and closing quotes stay in place.",
    "keys": [
      "c",
      "i",
      "\""
    ],
    "task": "Change inside quotes, then escape.",
    "sequence": "ci\"catppuccin<Esc>",
    "code": [
      "const theme = \"replace-this-theme\";",
      "notify(\"production\");",
      "console.log(theme);"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Change inside quotes, then escape. · repetition 1 of 3",
        "code": [
          "const theme = \"replace-this-theme\";",
          "notify(\"production\");",
          "console.log(theme);"
        ]
      },
      {
        "goal": "Change inside quotes, then escape. · repetition 2 of 3",
        "code": [
          "notify(\"server started successfully\");",
          "apply(\"ready\");",
          "console.log(apply);"
        ]
      },
      {
        "goal": "Change inside quotes, then escape. · repetition 3 of 3",
        "code": [
          "bindKey(\"findFiles\", picker);",
          "render(\"Find files\");",
          "console.log(render);"
        ]
      }
    ],
    "commonMistake": "Keep the order operator → inside/around → object. For example: d + i + w.",
    "challenge": {
      "instruction": "Change inside quotes, then escape. Enter “catppuccin” where text is requested.",
      "replacement": "catppuccin",
      "cursor": [
        1,
        0
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Enter “catppuccin” before returning to Normal mode."
      ],
      "success": "The buffer now contains “catppuccin” in the intended location."
    },
    "reviewItems": [
      {
        "key": "c",
        "description": "Start the change operator to clear the target and enter Insert mode.",
        "sequence": "ci\"catppuccin<Esc>"
      },
      {
        "key": "i",
        "description": "Keep both quote characters while replacing the text inside them.",
        "sequence": "ci\"catppuccin<Esc>"
      },
      {
        "key": "\"",
        "description": "Replace the double-quoted text with catppuccin and press Esc.",
        "sequence": "ci\"catppuccin<Esc>"
      }
    ]
  },
  {
    "group": "Text Objects - Quotes",
    "id": "change-around-quotes",
    "title": "Change Around Quotes",
    "eyebrow": "Text Objects - Quotes",
    "summary": "ca\" replaces quoted content, both quote marks, and adjacent whitespace when available.",
    "detail": "Use ca\" when you want to replace the delimiters too. Type any quotes or separating spaces the new text needs, then press Esc. Use ci\" to keep the existing quotes.",
    "keys": [
      "c",
      "a",
      "\""
    ],
    "task": "Change around quotes, then escape.",
    "sequence": "ca\"\"catppuccin\"<Esc>",
    "code": [
      "const theme = \"replace-this-theme\";",
      "notify(\"production\");",
      "console.log(theme);"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Change around quotes, then escape. · repetition 1 of 3",
        "code": [
          "const theme = \"replace-this-theme\";",
          "notify(\"production\");",
          "console.log(theme);"
        ]
      },
      {
        "goal": "Change around quotes, then escape. · repetition 2 of 3",
        "code": [
          "notify(\"server started successfully\");",
          "apply(\"ready\");",
          "console.log(apply);"
        ]
      },
      {
        "goal": "Change around quotes, then escape. · repetition 3 of 3",
        "code": [
          "bindKey(\"findFiles\", picker);",
          "render(\"Find files\");",
          "console.log(render);"
        ]
      }
    ],
    "commonMistake": "Keep the order operator → inside/around → object. For example: d + i + w.",
    "challenge": {
      "instruction": "Change around quotes, then escape. Enter “\"catppuccin\"” where text is requested.",
      "replacement": "\"catppuccin\"",
      "cursor": [
        1,
        0
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Enter “\"catppuccin\"” before returning to Normal mode."
      ],
      "success": "The buffer now contains “\"catppuccin\"” in the intended location."
    },
    "reviewItems": [
      {
        "key": "c",
        "description": "Start the change operator to replace the target and enter Insert mode.",
        "sequence": "ca\"\"catppuccin\"<Esc>"
      },
      {
        "key": "a",
        "description": "Include both surrounding quote marks (and any adjacent whitespace) in the change.",
        "sequence": "ca\"\"catppuccin\"<Esc>"
      },
      {
        "key": "\"",
        "description": "Replace the entire double-quoted literal with \"catppuccin\" and press Esc.",
        "sequence": "ca\"\"catppuccin\"<Esc>"
      }
    ]
  },
  {
    "group": "Text Objects - Quotes",
    "id": "quotes-review",
    "title": "Quotes Review",
    "eyebrow": "Text Objects - Quotes",
    "summary": "Review every delete and change combination for double-quoted text.",
    "detail": "Review every delete and change combination for double-quoted text.",
    "keys": [
      "di\"",
      "da\"",
      "ci\"",
      "ca\""
    ],
    "task": "Practice each listed operation separately from a fresh copy of the fixture.",
    "sequence": "di\"",
    "code": [
      "const theme = \"replace-this-theme\";",
      "notify(\"production\");",
      "console.log(theme);"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Practice each listed operation separately from a fresh copy of the fixture. · repetition 1 of 3",
        "code": [
          "const theme = \"replace-this-theme\";",
          "notify(\"production\");",
          "console.log(theme);"
        ]
      },
      {
        "goal": "Practice each listed operation separately from a fresh copy of the fixture. · repetition 2 of 3",
        "code": [
          "notify(\"server started successfully\");",
          "apply(\"ready\");",
          "console.log(apply);"
        ]
      },
      {
        "goal": "Practice each listed operation separately from a fresh copy of the fixture. · repetition 3 of 3",
        "code": [
          "bindKey(\"findFiles\", picker);",
          "render(\"Find files\");",
          "console.log(render);"
        ]
      }
    ],
    "commonMistake": "Keep the order operator → inside/around → object. For example: d + i + w.",
    "challenge": {
      "instruction": "Practice each listed operation separately from a fresh copy of the fixture.",
      "cursor": [
        1,
        0
      ],
      "hints": [
        "Begin with di\".",
        "Read the command as operator, inside/around, then object.",
        "Compose the command from: di\", da\", ci\", ca\"."
      ],
      "success": "Quotes Review produced the requested buffer and cursor state."
    },
    "reviewOnly": true,
    "reviewItems": [
      {
        "key": "di\"",
        "description": "Delete inside the double quotes while keeping both quote marks.",
        "sequence": "di\""
      },
      {
        "key": "da\"",
        "description": "Delete the quoted text along with its double quotes.",
        "sequence": "da\""
      },
      {
        "key": "ci\"",
        "description": "Change inside the double quotes to updated while keeping the quotes.",
        "sequence": "ci\"updated<Esc>"
      },
      {
        "key": "ca\"",
        "description": "Replace the entire quoted literal (including its quotes) with the identifier updated.",
        "sequence": "ca\"updated<Esc>"
      }
    ]
  }
] satisfies readonly Lesson[];

export default lessons;
