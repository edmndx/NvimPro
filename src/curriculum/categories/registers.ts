import type { Lesson } from "../schema";

const lessons = [
  {
    "group": "Registers",
    "id": "yank-register",
    "title": "Use the Yank Register",
    "eyebrow": "Registers",
    "summary": "An unqualified yank updates register 0. Deletes and yanks that explicitly name another register leave it intact. Use \"0p to put its text.",
    "detail": "An unqualified yank updates register 0. Deletes and yanks that explicitly name another register leave it intact. Use \"0p to put its text.",
    "keys": [
      "\"0",
      "p"
    ],
    "task": "Put the latest yanked text from register 0.",
    "sequence": "\"0p",
    "code": [
      "const copied = 'keep this text';",
      "const disposable = 'delete this';",
      "console.log(copied);"
    ],
    "tip": "The practice buffer seeds register 0 with the line `const yanked = true;`. In your editor, yank some text before using \"0p.",
    "drills": [
      {
        "goal": "Put the latest yanked text from register 0. · repetition 1 of 3",
        "code": [
          "const copied = 'keep this text';",
          "const disposable = 'delete this';",
          "console.log(copied);"
        ]
      },
      {
        "goal": "Put the latest yanked text from register 0. · repetition 2 of 3",
        "code": [
          "const alpha = 1;",
          "const beta = 2;",
          "const gamma = 3;"
        ]
      },
      {
        "goal": "Put the latest yanked text from register 0. · repetition 3 of 3",
        "code": [
          "map('n', 'x', action);",
          "map('n', 'y', other);",
          "console.log(map);"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "Put the latest yanked text from register 0.",
      "cursor": [
        1,
        0
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Compose the command from: \"0, p."
      ],
      "success": "Use the Yank Register produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": "\"0",
        "description": "Select the yank register 0, which holds the most recent unqualified yank even after deletions.",
        "sequence": "\"0p"
      },
      {
        "key": "p",
        "description": "Put the contents of register 0 below or after the cursor with \"0p.",
        "sequence": "\"0p"
      }
    ]
  },
  {
    "group": "Registers",
    "id": "named-registers",
    "title": "Named Registers",
    "eyebrow": "Registers",
    "summary": "Type \"ayy to yank the current line into register a, then \"ap to put it below the current line. Give the \"a prefix to each command.",
    "detail": "Type \"ayy to yank the current line into register a, then \"ap to put it below the current line. Give the \"a prefix to each command.",
    "keys": [
      "\"a",
      "yy",
      "\"a",
      "p"
    ],
    "task": "Yank a line into register a, then put it.",
    "sequence": "\"ayy\"ap",
    "code": [
      "const copied = 'keep this text';",
      "const disposable = 'delete this';",
      "console.log(copied);"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Yank a line into register a, then put it. · repetition 1 of 3",
        "code": [
          "const copied = 'keep this text';",
          "const disposable = 'delete this';",
          "console.log(copied);"
        ]
      },
      {
        "goal": "Yank a line into register a, then put it. · repetition 2 of 3",
        "code": [
          "const alpha = 1;",
          "const beta = 2;",
          "const gamma = 3;"
        ]
      },
      {
        "goal": "Yank a line into register a, then put it. · repetition 3 of 3",
        "code": [
          "map('n', 'x', action);",
          "map('n', 'y', other);",
          "console.log(map);"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "Yank a line into register a, then put it.",
      "cursor": [
        1,
        0
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Compose the command from: \"a, yy, \"a, p."
      ],
      "success": "Named Registers produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": "\"a",
        "description": "Target named register a (use uppercase \"A in Neovim to append instead of overwriting).",
        "sequence": "\"ayy\"ap"
      },
      {
        "key": "yy",
        "description": "Yank the current full line into register a with \"ayy.",
        "sequence": "\"ayy\"ap"
      },
      {
        "key": "p",
        "description": "Put the yanked line from register a below the current line with \"ap.",
        "sequence": "\"ayy\"ap"
      }
    ]
  },
  {
    "group": "Registers",
    "id": "black-hole-register",
    "title": "Delete Without Overwriting",
    "eyebrow": "Registers",
    "summary": "Prefix dw with \"_ to discard the deleted text and leave the unnamed register intact. The complete command is \"_dw.",
    "detail": "Prefix dw with \"_ to discard the deleted text and leave the unnamed register intact. The complete command is \"_dw.",
    "keys": [
      "\"_",
      "d",
      "w"
    ],
    "task": "Delete a word without changing the active paste register.",
    "sequence": "\"_dw",
    "code": [
      "const copied = 'keep this text';",
      "const disposable = 'delete this';",
      "console.log(copied);"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Delete a word without changing the active paste register. · repetition 1 of 3",
        "code": [
          "const copied = 'keep this text';",
          "const disposable = 'delete this';",
          "console.log(copied);"
        ]
      },
      {
        "goal": "Delete a word without changing the active paste register. · repetition 2 of 3",
        "code": [
          "const alpha = 1;",
          "const beta = 2;",
          "const gamma = 3;"
        ]
      },
      {
        "goal": "Delete a word without changing the active paste register. · repetition 3 of 3",
        "code": [
          "map('n', 'x', action);",
          "map('n', 'y', other);",
          "console.log(map);"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "Delete a word without changing the active paste register.",
      "cursor": [
        1,
        0
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Compose the command from: \"_, d, w."
      ],
      "success": "Delete Without Overwriting produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": "\"_",
        "description": "Select the black-hole register so deleted text is discarded without touching other registers.",
        "sequence": "\"_dw"
      },
      {
        "key": "d",
        "description": "Start the delete operator with the black-hole register active.",
        "sequence": "\"_dw"
      },
      {
        "key": "w",
        "description": "Delete through the next word boundary while keeping the unnamed register intact.",
        "sequence": "\"_dw"
      }
    ]
  },
  {
    "group": "Registers",
    "id": "inspect-registers",
    "title": "Inspect Registers",
    "eyebrow": "Registers",
    "summary": ":registers shows the current contents of named, numbered, and special registers.",
    "detail": ":registers shows the current contents of named, numbered, and special registers.",
    "keys": [
      ":registers",
      "Enter"
    ],
    "task": "Open the register list.",
    "sequence": ":registers<Enter>",
    "code": [
      "const copied = 'keep this text';",
      "const disposable = 'delete this';",
      "console.log(copied);"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Open the register list. · repetition 1 of 3",
        "code": [
          "const copied = 'keep this text';",
          "const disposable = 'delete this';",
          "console.log(copied);"
        ]
      },
      {
        "goal": "Open the register list. · repetition 2 of 3",
        "code": [
          "const alpha = 1;",
          "const beta = 2;",
          "const gamma = 3;"
        ]
      },
      {
        "goal": "Open the register list. · repetition 3 of 3",
        "code": [
          "map('n', 'x', action);",
          "map('n', 'y', other);",
          "console.log(map);"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "Open the register list.",
      "cursor": [
        1,
        0
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Compose the command from: :registers, Enter."
      ],
      "success": "Inspect Registers produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": ":registers",
        "description": "Display the contents and linewise/characterwise type of active registers (:reg is a shorthand).",
        "sequence": ":registers<Enter>"
      },
      {
        "key": "Enter",
        "description": "Execute :registers on the command line.",
        "sequence": ":registers<Enter>"
      }
    ]
  },
  {
    "group": "Registers",
    "id": "registers-review",
    "title": "Registers Review",
    "eyebrow": "Registers",
    "summary": "Review every command introduced in Registers before moving to the next category.",
    "detail": "Review every command introduced in Registers before moving to the next category.",
    "keys": [
      "\"0",
      "p",
      "\"a",
      "yy",
      "\"_",
      "d",
      "w",
      ":registers",
      "Enter"
    ],
    "task": "",
    "sequence": "\"0p",
    "code": [
      "const copied = 'keep this text';",
      "const disposable = 'delete this';",
      "console.log(copied);"
    ],
    "tip": "Return to any command in Registers that still requires conscious recall.",
    "reviewOnly": true,
    "reviewItems": [
      {
        "key": "\"0",
        "description": "An unqualified yank updates register 0. Deletes and yanks that explicitly name another register leave it intact. Use \"0p to put its text.",
        "sequence": "\"0p",
        "code": [
          "const copied = 'keep this text';",
          "const disposable = 'delete this';",
          "console.log(copied);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "p",
        "description": "An unqualified yank updates register 0. Deletes and yanks that explicitly name another register leave it intact. Use \"0p to put its text.",
        "sequence": "\"0p",
        "code": [
          "const copied = 'keep this text';",
          "const disposable = 'delete this';",
          "console.log(copied);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "\"a",
        "description": "Type \"ayy to yank the current line into register a, then \"ap to put it below the current line. Give the \"a prefix to each command.",
        "sequence": "\"ayy\"ap",
        "code": [
          "const copied = 'keep this text';",
          "const disposable = 'delete this';",
          "console.log(copied);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "yy",
        "description": "Type \"ayy to yank the current line into register a, then \"ap to put it below the current line. Give the \"a prefix to each command.",
        "sequence": "\"ayy\"ap",
        "code": [
          "const copied = 'keep this text';",
          "const disposable = 'delete this';",
          "console.log(copied);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "\"_",
        "description": "Prefix dw with \"_ to discard the deleted text and leave the unnamed register intact. The complete command is \"_dw.",
        "sequence": "\"_dw",
        "code": [
          "const copied = 'keep this text';",
          "const disposable = 'delete this';",
          "console.log(copied);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "d",
        "description": "Prefix dw with \"_ to discard the deleted text and leave the unnamed register intact. The complete command is \"_dw.",
        "sequence": "\"_dw",
        "code": [
          "const copied = 'keep this text';",
          "const disposable = 'delete this';",
          "console.log(copied);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "w",
        "description": "Prefix dw with \"_ to discard the deleted text and leave the unnamed register intact. The complete command is \"_dw.",
        "sequence": "\"_dw",
        "code": [
          "const copied = 'keep this text';",
          "const disposable = 'delete this';",
          "console.log(copied);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": ":registers",
        "description": ":registers shows the current contents of named, numbered, and special registers.",
        "sequence": ":registers<Enter>",
        "code": [
          "const copied = 'keep this text';",
          "const disposable = 'delete this';",
          "console.log(copied);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "Enter",
        "description": ":registers shows the current contents of named, numbered, and special registers.",
        "sequence": ":registers<Enter>",
        "code": [
          "const copied = 'keep this text';",
          "const disposable = 'delete this';",
          "console.log(copied);"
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
