import type { Lesson } from "../schema";

const lessons = [
  {
    "group": "Substitution",
    "id": "substitute-once",
    "title": "Replace Once",
    "eyebrow": "Substitution",
    "summary": "Type :s/old/new and press Enter to replace the first match on the current line by default.",
    "detail": "Without a range or the g flag, :s acts only on the cursor's line and replaces only its first match.",
    "keys": [
      ":s",
      "Enter"
    ],
    "task": "Replace old with new on the current line.",
    "sequence": ":s/old/new<Enter>",
    "code": [
      "const oldValue = config.oldValue;",
      "notify('old value');",
      "console.log(oldValue);"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Replace old with new on the current line. · repetition 1 of 3",
        "code": [
          "const oldValue = config.oldValue;",
          "notify('old value');",
          "console.log(oldValue);"
        ]
      },
      {
        "goal": "Replace old with new on the current line. · repetition 2 of 3",
        "code": [
          "const oldName = oldValue;",
          "const oldLabel = oldName;",
          "console.log(oldLabel);"
        ]
      },
      {
        "goal": "Replace old with new on the current line. · repetition 3 of 3",
        "code": [
          "const theme = 'old';",
          "const fallback = 'old';",
          "console.log(theme);"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "Replace old with new on the current line.",
      "cursor": [
        1,
        0
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Compose the command from: :s, Enter."
      ],
      "success": "Replace Once produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": ":s",
        "description": "Substitute the first match of old with new on the current line.",
        "sequence": ":s/old/new<Enter>"
      },
      {
        "key": "Enter",
        "description": "Submit the :s/old/new substitution command.",
        "sequence": ":s/old/new<Enter>"
      }
    ]
  },
  {
    "group": "Substitution",
    "id": "substitute-file",
    "title": "Replace Throughout a File",
    "eyebrow": "Substitution",
    "summary": "Type :%s/old/new/g and press Enter. % covers all lines and g replaces every match on each line by default.",
    "detail": "Type :%s/old/new/g and press Enter. % covers all lines and g replaces every match on each line by default.",
    "keys": [
      ":%s",
      "g"
    ],
    "task": "Replace every old value in the file.",
    "sequence": ":%s/old/new/g<Enter>",
    "code": [
      "const oldValue = config.oldValue;",
      "notify('old value');",
      "console.log(oldValue);"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Replace every old value in the file. · repetition 1 of 3",
        "code": [
          "const oldValue = config.oldValue;",
          "notify('old value');",
          "console.log(oldValue);"
        ]
      },
      {
        "goal": "Replace every old value in the file. · repetition 2 of 3",
        "code": [
          "const oldName = oldValue;",
          "const oldLabel = oldName;",
          "console.log(oldLabel);"
        ]
      },
      {
        "goal": "Replace every old value in the file. · repetition 3 of 3",
        "code": [
          "const theme = 'old';",
          "const fallback = 'old';",
          "console.log(theme);"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "Replace every old value in the file.",
      "cursor": [
        1,
        0
      ],
      "hints": [
        "Open Command-line mode and type %s/old/new/g.",
        "% targets every line in the buffer and g replaces all matches per line.",
        "Press Enter to execute :%s/old/new/g."
      ],
      "success": "Replace Throughout a File produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": ":%s",
        "description": "Run substitution across every line in the buffer (% means 1,$).",
        "sequence": ":%s/old/new/g<Enter>"
      },
      {
        "key": "g",
        "description": "Replace every match on each line instead of only the first match.",
        "sequence": ":%s/old/new/g<Enter>"
      }
    ]
  },
  {
    "group": "Substitution",
    "id": "confirm-substitution",
    "title": "Confirm Replacements",
    "eyebrow": "Substitution",
    "summary": "Type :%s/old/new/gc and press Enter to start confirmation. At each prompt, press y to replace, n to skip, a to replace all remaining matches, lowercase l to replace this match and stop, or q to stop.",
    "detail": "Submitting :%s with gc opens a confirmation stage instead of replacing immediately. This exercise accepts one match, skips one, then uses l to replace the current match and stop.",
    "keys": [
      ":%s",
      "gc",
      "y",
      "n",
      "a",
      "l",
      "q"
    ],
    "task": "Start a confirmed replacement, accept one match, skip one, then replace the current match and stop.",
    "sequence": ":%s/old/new/gc<Enter>ynl",
    "code": [
      "const oldValue = config.oldValue;",
      "notify('old value');",
      "console.log(oldValue);"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Start a confirmed replacement, accept one match, skip one, then replace the current match and stop. · repetition 1 of 3",
        "code": [
          "const oldValue = config.oldValue;",
          "notify('old value');",
          "console.log(oldValue);"
        ]
      },
      {
        "goal": "Start a confirmed replacement, accept one match, skip one, then replace the current match and stop. · repetition 2 of 3",
        "code": [
          "const oldName = oldValue;",
          "const oldLabel = oldName;",
          "console.log(oldLabel);"
        ]
      },
      {
        "goal": "Start a confirmed replacement, accept one match, skip one, then replace the current match and stop. · repetition 3 of 3",
        "code": [
          "const theme = 'old';",
          "const fallback = 'old';",
          "const label = 'old';",
          "console.log(theme);"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "Run the confirmed replacement, press y for the first match, n for the second, then l to replace the current match and stop.",
      "cursor": [
        1,
        0
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "After Enter, use y, n, then l at the confirmation prompts."
      ],
      "success": "Confirm Replacements produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": ":%s",
        "description": "Type :%s/old/new/gc and press Enter to start confirmation. At each prompt, press y to replace, n to skip, a to replace all remaining matches, lowercase l to replace this match and stop, or q to stop.",
        "sequence": ":%s/old/new/gc<Enter>ynl"
      },
      {
        "key": "gc",
        "description": "Add c after g and press Enter to start confirmation. Press y to replace, n to skip, a to replace all remaining matches, l to replace this match and stop, or q to stop.",
        "sequence": ":%s/old/new/gc<Enter>ynl"
      },
      {
        "key": "y",
        "description": "Accept the first replacement, then quit.",
        "sequence": ":%s/old/new/gc<Enter>yq"
      },
      {
        "key": "n",
        "description": "Skip the first match, then quit.",
        "sequence": ":%s/old/new/gc<Enter>nq"
      },
      {
        "key": "a",
        "description": "Accept this replacement and every remaining match.",
        "sequence": ":%s/old/new/gc<Enter>a"
      },
      {
        "key": "l",
        "description": "Replace this match and stop, even if more matches remain.",
        "sequence": ":%s/old/new/gc<Enter>l"
      },
      {
        "key": "q",
        "description": "Quit confirmation without replacing the current match.",
        "sequence": ":%s/old/new/gc<Enter>q"
      }
    ]
  },
  {
    "group": "Substitution",
    "id": "reuse-search",
    "title": "Reuse the Previous Search",
    "eyebrow": "Substitution",
    "summary": "In :%s//new/g, the two slashes leave the pattern empty so Neovim reuses the last pattern. Start with /old then Enter to choose old.",
    "detail": "In :%s//new/g, the two slashes leave the pattern empty so Neovim reuses the last pattern. Start with /old then Enter to choose old.",
    "keys": [
      ":%s//",
      "g"
    ],
    "task": "Replace every match from the previous search.",
    "sequence": ":%s//new/g<Enter>",
    "code": [
      "const oldValue = config.oldValue;",
      "notify('old value');",
      "console.log(oldValue);"
    ],
    "tip": "The practice buffer seeds old as the last search pattern. In your editor, run /old with Enter, then submit :%s//new/g with Enter.",
    "drills": [
      {
        "goal": "Replace every match from the previous search. · repetition 1 of 3",
        "code": [
          "const oldValue = config.oldValue;",
          "notify('old value');",
          "console.log(oldValue);"
        ]
      },
      {
        "goal": "Replace every match from the previous search. · repetition 2 of 3",
        "code": [
          "const oldName = oldValue;",
          "const oldLabel = oldName;",
          "console.log(oldLabel);"
        ]
      },
      {
        "goal": "Replace every match from the previous search. · repetition 3 of 3",
        "code": [
          "const theme = 'old';",
          "const fallback = 'old';",
          "console.log(theme);"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "Replace every match from the previous search.",
      "cursor": [
        1,
        0
      ],
      "hints": [
        "Leave the search pattern empty between the first two slashes: :%s//new/g.",
        "Neovim reuses the last search pattern stored in register /.",
        "Press Enter to execute :%s//new/g."
      ],
      "success": "Reuse the Previous Search produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": ":%s//",
        "description": "Leave the pattern empty in :%s//new/g so Neovim reuses the last search pattern.",
        "sequence": ":%s//new/g<Enter>"
      },
      {
        "key": "g",
        "description": "Replace every occurrence of the reused search pattern on each line.",
        "sequence": ":%s//new/g<Enter>"
      }
    ]
  },
  {
    "group": "Substitution",
    "id": "substitution-review",
    "title": "Substitution Review",
    "eyebrow": "Substitution",
    "summary": "Review every command introduced in Substitution before moving to the next category.",
    "detail": "Review every command introduced in Substitution before moving to the next category.",
    "keys": [
      ":s",
      "Enter",
      ":%s",
      "g",
      "gc",
      "y",
      "n",
      "a",
      "l",
      "q",
      ":%s//"
    ],
    "task": "",
    "sequence": ":s/old/new<Enter>",
    "code": [
      "const oldValue = config.oldValue;",
      "notify('old value');",
      "console.log(oldValue);"
    ],
    "tip": "Return to any command in Substitution that still requires conscious recall.",
    "reviewOnly": true,
    "reviewItems": [
      {
        "key": ":s",
        "description": "Type :s/old/new and press Enter to replace the first match on the current line by default.",
        "sequence": ":s/old/new<Enter>",
        "code": [
          "const oldValue = config.oldValue;",
          "notify('old value');",
          "console.log(oldValue);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "Enter",
        "description": "Type :s/old/new and press Enter to replace the first match on the current line by default.",
        "sequence": ":s/old/new<Enter>",
        "code": [
          "const oldValue = config.oldValue;",
          "notify('old value');",
          "console.log(oldValue);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": ":%s",
        "description": "Type :%s/old/new/g and press Enter. % covers all lines and g replaces every match on each line by default.",
        "sequence": ":%s/old/new/g<Enter>",
        "code": [
          "const oldValue = config.oldValue;",
          "notify('old value');",
          "console.log(oldValue);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "g",
        "description": "Type :%s/old/new/g and press Enter. % covers all lines and g replaces every match on each line by default.",
        "sequence": ":%s/old/new/g<Enter>",
        "code": [
          "const oldValue = config.oldValue;",
          "notify('old value');",
          "console.log(oldValue);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "gc",
        "description": "Add c after g and press Enter to start confirmation. Press y to replace, n to skip, a to replace all remaining matches, l to replace this match and stop, or q to stop.",
        "sequence": ":%s/old/new/gc<Enter>ynl",
        "code": [
          "const oldValue = config.oldValue;",
          "notify('old value');",
          "console.log(oldValue);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "y",
        "description": "Accept the first replacement, then quit.",
        "sequence": ":%s/old/new/gc<Enter>yq",
        "code": [
          "const oldValue = config.oldValue;",
          "notify('old value');",
          "console.log(oldValue);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "n",
        "description": "Skip the first match, then quit.",
        "sequence": ":%s/old/new/gc<Enter>nq",
        "code": [
          "const oldValue = config.oldValue;",
          "notify('old value');",
          "console.log(oldValue);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "a",
        "description": "Accept this replacement and every remaining match.",
        "sequence": ":%s/old/new/gc<Enter>a",
        "code": [
          "const oldValue = config.oldValue;",
          "notify('old value');",
          "console.log(oldValue);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "l",
        "description": "Replace this match and stop, even if more matches remain.",
        "sequence": ":%s/old/new/gc<Enter>l",
        "code": [
          "const oldValue = config.oldValue;",
          "notify('old value');",
          "console.log(oldValue);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "q",
        "description": "Quit confirmation without replacing the current match.",
        "sequence": ":%s/old/new/gc<Enter>q",
        "code": [
          "const oldValue = config.oldValue;",
          "notify('old value');",
          "console.log(oldValue);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": ":%s//",
        "description": "In :%s//new/g, the two slashes leave the pattern empty so Neovim reuses the last pattern. Start with /old then Enter to choose old.",
        "sequence": ":%s//new/g<Enter>",
        "code": [
          "const oldValue = config.oldValue;",
          "notify('old value');",
          "console.log(oldValue);"
        ],
        "cursor": [
          1,
          0
        ]
      }
    ],
    "cursor": [
      1,
      2
    ]
  }
] satisfies readonly Lesson[];

export default lessons;
