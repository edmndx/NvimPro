import type { Lesson } from "../schema";

const lessons = [
  {
    "group": "Macros",
    "id": "record-macro",
    "title": "Record a Macro",
    "eyebrow": "Macros",
    "summary": "In Normal mode, press qa to start recording into register a. After the edit, return to Normal mode and press q to stop.",
    "detail": "While recording, every keystroke executes normally and is saved into the chosen register (a–z). Use uppercase (such as qA) in Neovim to append more commands to an existing macro.",
    "keys": [
      "q",
      "a"
    ],
    "task": "Start recording into register a with qa, change the current word to changed with ciwchanged and Esc, then press q to stop.",
    "sequence": "qaciwchanged<Esc>q",
    "code": [
      "user.oldName = 'Ada';",
      "user.oldName = 'Linus';",
      "user.oldName = 'Grace';"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Record qa, run ciwchanged and Esc, then stop recording with q. · repetition 1 of 3",
        "code": [
          "user.oldName = 'Ada';",
          "user.oldName = 'Linus';",
          "user.oldName = 'Grace';"
        ]
      },
      {
        "goal": "Record qa, run ciwchanged and Esc, then stop recording with q. · repetition 2 of 3",
        "code": [
          "plugin.enabled = false;",
          "theme.enabled = false;",
          "lsp.enabled = false;"
        ]
      },
      {
        "goal": "Record qa, run ciwchanged and Esc, then stop recording with q. · repetition 3 of 3",
        "code": [
          "const alpha = legacy(input.alpha);",
          "const beta = legacy(input.beta);",
          "const gamma = legacy(input.gamma);"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "Press qa to record into register a, run ciwchanged and press Esc, then press q to stop recording.",
      "replacement": "changed",
      "cursor": [
        1,
        0
      ],
      "hints": [
        "Start in Normal mode and press qa to begin recording into register a.",
        "Change the word under the cursor with ciw, type changed, and press Esc.",
        "Press q once in Normal mode to stop recording."
      ],
      "success": "Record a Macro produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": "q",
        "description": "Press q followed by a register letter to start recording, and press q again in Normal mode to stop.",
        "sequence": "qaciwchanged<Esc>q"
      },
      {
        "key": "a",
        "description": "Store the recorded ciwchanged<Esc> keystrokes in register a.",
        "sequence": "qaciwchanged<Esc>q"
      }
    ]
  },
  {
    "group": "Macros",
    "id": "replay-macro",
    "title": "Replay a Macro",
    "eyebrow": "Macros",
    "summary": "@a executes the commands stored in register a.",
    "detail": "@a executes the commands stored in register a.",
    "keys": [
      "@",
      "a"
    ],
    "task": "Replay macro a once.",
    "sequence": "@a",
    "code": [
      "user.oldName = 'Ada';",
      "user.oldName = 'Linus';",
      "user.oldName = 'Grace';"
    ],
    "tip": "This practice buffer seeds register a with the motion w. Record your own macro with qa, commands, then q before replaying it in your editor.",
    "drills": [
      {
        "goal": "Replay macro a once. · repetition 1 of 3",
        "code": [
          "user.oldName = 'Ada';",
          "user.oldName = 'Linus';",
          "user.oldName = 'Grace';"
        ]
      },
      {
        "goal": "Replay macro a once. · repetition 2 of 3",
        "code": [
          "plugin.enabled = false;",
          "theme.enabled = false;",
          "lsp.enabled = false;"
        ]
      },
      {
        "goal": "Replay macro a once. · repetition 3 of 3",
        "code": [
          "const alpha = legacy(input.alpha);",
          "const beta = legacy(input.beta);",
          "const gamma = legacy(input.gamma);"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "Replay macro a once.",
      "cursor": [
        1,
        0
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Compose the command from: @, a."
      ],
      "success": "Replay a Macro produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": "@",
        "description": "Execute the keystrokes stored in the register named immediately after @.",
        "sequence": "@a"
      },
      {
        "key": "a",
        "description": "Choose register a as the macro to replay with @a.",
        "sequence": "@a"
      }
    ]
  },
  {
    "group": "Macros",
    "id": "repeat-macro",
    "title": "Repeat the Latest Macro",
    "eyebrow": "Macros",
    "summary": "@@ repeats the most recently executed macro without naming its register again.",
    "detail": "@@ repeats the most recently executed macro without naming its register again.",
    "keys": [
      "@",
      "@"
    ],
    "task": "Repeat the latest macro.",
    "sequence": "@@",
    "code": [
      "user.oldName = 'Ada';",
      "user.oldName = 'Linus';",
      "user.oldName = 'Grace';"
    ],
    "tip": "This practice buffer seeds a macro containing w and remembers it as the latest executed macro. In your editor, execute @a before using @@.",
    "drills": [
      {
        "goal": "Repeat the latest macro. · repetition 1 of 3",
        "code": [
          "user.oldName = 'Ada';",
          "user.oldName = 'Linus';",
          "user.oldName = 'Grace';"
        ]
      },
      {
        "goal": "Repeat the latest macro. · repetition 2 of 3",
        "code": [
          "plugin.enabled = false;",
          "theme.enabled = false;",
          "lsp.enabled = false;"
        ]
      },
      {
        "goal": "Repeat the latest macro. · repetition 3 of 3",
        "code": [
          "const alpha = legacy(input.alpha);",
          "const beta = legacy(input.beta);",
          "const gamma = legacy(input.gamma);"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "Repeat the latest macro.",
      "cursor": [
        1,
        0
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Compose the command from: @, @."
      ],
      "success": "Repeat the Latest Macro produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": "@",
        "description": "@@ repeats the most recently executed macro without naming its register again.",
        "sequence": "@@"
      }
    ]
  },
  {
    "group": "Macros",
    "id": "macro-with-count",
    "title": "Run a Macro with a Count",
    "eyebrow": "Macros",
    "summary": "Put the count before @ and the register name after it. 10@a runs the macro in register a ten times.",
    "detail": "Put the count before @ and the register name after it. 10@a runs the macro in register a ten times.",
    "keys": [
      "10",
      "@",
      "a"
    ],
    "task": "Execute macro a ten times.",
    "sequence": "10@a",
    "code": [
      "user.oldName = 'Ada';",
      "user.oldName = 'Linus';",
      "user.oldName = 'Grace';"
    ],
    "tip": "This practice buffer seeds register a with the motion w. Record your own macro with qa, commands, then q before replaying it in your editor.",
    "drills": [
      {
        "goal": "Execute macro a ten times. · repetition 1 of 3",
        "code": [
          "user.oldName = 'Ada';",
          "user.oldName = 'Linus';",
          "user.oldName = 'Grace';"
        ]
      },
      {
        "goal": "Execute macro a ten times. · repetition 2 of 3",
        "code": [
          "plugin.enabled = false;",
          "theme.enabled = false;",
          "lsp.enabled = false;"
        ]
      },
      {
        "goal": "Execute macro a ten times. · repetition 3 of 3",
        "code": [
          "const alpha = legacy(input.alpha);",
          "const beta = legacy(input.beta);",
          "const gamma = legacy(input.gamma);"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "Execute macro a ten times.",
      "cursor": [
        1,
        0
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Compose the command from: 10, @, a."
      ],
      "success": "Run a Macro with a Count produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": "10",
        "description": "Supply a repeat count of ten before @ so the macro runs ten times.",
        "sequence": "10@a"
      },
      {
        "key": "@",
        "description": "Trigger macro execution for the following register.",
        "sequence": "10@a"
      },
      {
        "key": "a",
        "description": "Replay register a ten times in succession with 10@a.",
        "sequence": "10@a"
      }
    ]
  },
  {
    "group": "Macros",
    "id": "macros-review",
    "title": "Macros Review",
    "eyebrow": "Macros",
    "summary": "Review every command introduced in Macros before moving to the next category.",
    "detail": "Review every command introduced in Macros before moving to the next category.",
    "keys": [
      "q",
      "a",
      "@",
      "10",
      "@@"
    ],
    "task": "",
    "sequence": "qaciwchanged<Esc>q",
    "code": [
      "user.oldName = 'Ada';",
      "user.oldName = 'Linus';",
      "user.oldName = 'Grace';"
    ],
    "tip": "Return to any command in Macros that still requires conscious recall.",
    "reviewOnly": true,
    "reviewItems": [
      {
        "key": "q",
        "description": "In Normal mode, press qa to start recording into register a. After the edit, return to Normal mode and press q to stop.",
        "sequence": "qaciwchanged<Esc>q",
        "code": [
          "user.oldName = 'Ada';",
          "user.oldName = 'Linus';",
          "user.oldName = 'Grace';"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "a",
        "description": "In Normal mode, press qa to start recording into register a. After the edit, return to Normal mode and press q to stop.",
        "sequence": "qaciwchanged<Esc>q",
        "code": [
          "user.oldName = 'Ada';",
          "user.oldName = 'Linus';",
          "user.oldName = 'Grace';"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "@",
        "description": "Record w into a with qawq, then replay it with @a.",
        "sequence": "qawq@a",
        "code": [
          "user.oldName = 'Ada';",
          "user.oldName = 'Linus';",
          "user.oldName = 'Grace';"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "10",
        "description": "Record w into a, then execute it with a count of ten.",
        "sequence": "qawq10@a",
        "code": [
          "user.oldName = 'Ada';",
          "user.oldName = 'Linus';",
          "user.oldName = 'Grace';"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "@@",
        "description": "Record a macro, execute it once, then repeat the latest executed macro.",
        "sequence": "qawq@a@@"
      }
    ],
    "cursor": [
      1,
      2
    ]
  }
] satisfies readonly Lesson[];

export default lessons;
