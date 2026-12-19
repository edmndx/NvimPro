import type { Lesson } from "../schema";

const lessons = [
  {
    "group": "Insert Like a Pro",
    "id": "insert-line-ends",
    "title": "Insert at Line Ends",
    "eyebrow": "Insert Like a Pro",
    "summary": "I inserts at the first non-blank character; A appends at the end of the line.",
    "detail": "Unlike 0i, I skips leading indentation so typing begins right before the code on an indented line. A jumps past the final character on the line and enters Insert mode there.",
    "keys": [
      "I",
      "A",
      "Esc"
    ],
    "task": "First use I to prefix the indented line with // and a space; on the next step, use A to append a space and // configured at line end.",
    "sequence": "I//<Space><Esc>A<Space>//<Space>configured<Esc>",
    "code": [
      "if (greeting) {",
      "  console.log(greeting);",
      "}"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Use I at first non-blank, then A at line end on the next step. · repetition 1 of 3",
        "code": [
          "if (greeting) {",
          "  console.log(greeting);",
          "}"
        ]
      },
      {
        "goal": "Use I at first non-blank, then A at line end on the next step. · repetition 2 of 3",
        "code": [
          "if (servers.length) {",
          "  enableServers(servers);",
          "}"
        ]
      },
      {
        "goal": "Use I at first non-blank, then A at line end on the next step. · repetition 3 of 3",
        "code": [
          "if (ready) {",
          "  bindKey('save', saveFile);",
          "}"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "First insert // and a space at the first non-blank character with I; on step 2, append “ // configured” at line end with A.",
      "replacement": " // configured",
      "cursor": [
        1,
        6
      ],
      "hints": [
        "Start in Normal mode inside the indented statement; I jumps to column 3 (first non-blank) automatically.",
        "On step 1, press I, type // and a space, then press Esc. On step 2, press A, type “ // configured”, then press Esc.",
        "Press Esc after typing the text to complete each step in Normal mode."
      ],
      "success": "The indented statement was edited cleanly at its non-blank start and line end."
    },
    "reviewItems": [
      {
        "key": "I",
        "description": "Jump to the first non-blank character (preserving indentation) and insert // followed by a space.",
        "sequence": "I//<Space><Esc>"
      },
      {
        "key": "A",
        "description": "Jump to the end of the line and append a space followed by // configured.",
        "sequence": "A<Space>//<Space>configured<Esc>"
      },
      {
        "key": "Esc",
        "description": "Finish the append and return to Normal mode.",
        "sequence": "A<Space>//<Space>configured<Esc>"
      }
    ]
  },
  {
    "group": "Insert Like a Pro",
    "id": "opening-lines",
    "title": "Opening New Lines",
    "eyebrow": "Insert Like a Pro",
    "summary": "o opens a line below and O opens one above; both enter Insert mode.",
    "detail": "Both commands open a fresh line and enter Insert mode (preserving indentation in Neovim when filetype indent is enabled). First open below with o, then above with O on the next step.",
    "keys": [
      "o",
      "O"
    ],
    "task": "First open a new line below with o, type console.log('ready');, and press Esc; on step 2, open a line above with O.",
    "sequence": "oconsole.log('ready');<Esc>Oconsole.log('ready');<Esc>",
    "code": [
      "const greeting = 'hello';",
      "console.log(greeting);",
      "showGreeting(greeting);"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Open a new line below with o or above with O, type console.log('ready');, then press Esc. · repetition 1 of 3",
        "code": [
          "const greeting = 'hello';",
          "console.log(greeting);",
          "showGreeting(greeting);"
        ]
      },
      {
        "goal": "Open a new line below with o or above with O, type console.log('ready');, then press Esc. · repetition 2 of 3",
        "code": [
          "const servers = ['typescript'];",
          "enableServers(servers);",
          "console.log(servers);"
        ]
      },
      {
        "goal": "Open a new line below with o or above with O, type console.log('ready');, then press Esc. · repetition 3 of 3",
        "code": [
          "bindKey('save', saveFile);",
          "bindKey('close', closeFile);",
          "console.log(bindings);"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "Open a new line below with o or above with O, type console.log('ready');, then press Esc.",
      "replacement": "console.log('ready');",
      "cursor": [
        1,
        0
      ],
      "hints": [
        "Start in Normal mode at the displayed statement.",
        "Use o for a new line below or O for a new line above.",
        "Type console.log('ready'); and press Esc."
      ],
      "success": "The new line contains a complete JavaScript logging statement."
    },
    "reviewItems": [
      {
        "key": "o",
        "description": "Open a line below, type console.log('ready');, and return to Normal mode.",
        "sequence": "oconsole.log('ready');<Esc>"
      },
      {
        "key": "O",
        "description": "Open a line above, type console.log('ready');, and return to Normal mode.",
        "sequence": "Oconsole.log('ready');<Esc>"
      }
    ]
  },
  {
    "group": "Insert Like a Pro",
    "id": "small-edits",
    "title": "Making Small Edits",
    "eyebrow": "Insert Like a Pro",
    "summary": "s substitutes a character, x deletes one, and r replaces one in place.",
    "detail": "s deletes the character under the cursor and enters Insert mode. Type the replacement and press Esc. With r, type the replacement character directly after the command, as in rn. r completes immediately in Normal mode.",
    "keys": [
      "s",
      "x",
      "r"
    ],
    "task": "Substitute one character with n using s, press Esc, delete one character with x, then replace one with rn.",
    "sequence": "sn<Esc>xrn",
    "code": [
      "const greeting = 'hello';",
      "console.log(greeting);",
      "showGreeting(greeting);"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Substitute one character with n using s, press Esc, delete one character with x, then replace one with rn. · repetition 1 of 3",
        "code": [
          "const greeting = 'hello';",
          "console.log(greeting);",
          "showGreeting(greeting);"
        ]
      },
      {
        "goal": "Substitute one character with n using s, press Esc, delete one character with x, then replace one with rn. · repetition 2 of 3",
        "code": [
          "const servers = ['typescript'];",
          "enableServers(servers);",
          "console.log(servers);"
        ]
      },
      {
        "goal": "Substitute one character with n using s, press Esc, delete one character with x, then replace one with rn. · repetition 3 of 3",
        "code": [
          "bindKey('save', saveFile);",
          "bindKey('close', closeFile);",
          "console.log(bindings);"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "Substitute one character with n using s, press Esc, delete one character with x, then replace one with rn.",
      "replacement": "n",
      "cursor": [
        1,
        0
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Enter “n” before returning to Normal mode."
      ],
      "success": "The buffer now contains “n” in the intended location."
    },
    "reviewItems": [
      {
        "key": "s",
        "description": "Replace one character with n using Insert mode.",
        "sequence": "sn<Esc>"
      },
      {
        "key": "x",
        "description": "Delete the character under the cursor.",
        "sequence": "x"
      },
      {
        "key": "r",
        "description": "Replace the character under the cursor with n without entering Insert mode.",
        "sequence": "rn"
      }
    ]
  },
  {
    "group": "Insert Like a Pro",
    "id": "insert-like-a-pro-review",
    "title": "Insert Like a Pro Review",
    "eyebrow": "Insert Like a Pro",
    "summary": "Review every command introduced in Insert Like a Pro before moving to the next category.",
    "detail": "Review every command introduced in Insert Like a Pro before moving to the next category.",
    "keys": [
      "I",
      "A",
      "Esc",
      "o",
      "O",
      "s",
      "x",
      "r"
    ],
    "task": "",
    "sequence": "I//<Space><Esc>A<Space>//<Esc>",
    "code": [
      "const greeting = 'hello';",
      "console.log(greeting);",
      "showGreeting(greeting);"
    ],
    "tip": "Return to any command in Insert Like a Pro that still requires conscious recall.",
    "reviewOnly": true,
    "reviewItems": [
      {
        "key": "I",
        "description": "Jump to the first non-blank character (preserving indentation) and insert // followed by a space.",
        "sequence": "I//<Space><Esc>",
        "code": [
          "if (greeting) {",
          "  console.log(greeting);",
          "}"
        ],
        "cursor": [
          1,
          6
        ]
      },
      {
        "key": "A",
        "description": "Jump to the end of the line and append a space followed by // configured.",
        "sequence": "A<Space>//<Space>configured<Esc>",
        "code": [
          "if (greeting) {",
          "  console.log(greeting);",
          "}"
        ],
        "cursor": [
          1,
          6
        ]
      },
      {
        "key": "Esc",
        "description": "Finish the append and return to Normal mode.",
        "sequence": "A<Space>//<Space>configured<Esc>",
        "code": [
          "if (greeting) {",
          "  console.log(greeting);",
          "}"
        ],
        "cursor": [
          1,
          6
        ]
      },
      {
        "key": "o",
        "description": "Open a line below, type console.log('ready');, and return to Normal mode.",
        "sequence": "oconsole.log('ready');<Esc>",
        "code": [
          "const greeting = 'hello';",
          "console.log(greeting);",
          "showGreeting(greeting);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "O",
        "description": "Open a line above, type console.log('ready');, and return to Normal mode.",
        "sequence": "Oconsole.log('ready');<Esc>",
        "code": [
          "const greeting = 'hello';",
          "console.log(greeting);",
          "showGreeting(greeting);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "s",
        "description": "Replace one character with n using Insert mode.",
        "sequence": "sn<Esc>",
        "code": [
          "const greeting = 'hello';",
          "console.log(greeting);",
          "showGreeting(greeting);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "x",
        "description": "Delete the character under the cursor.",
        "sequence": "x",
        "code": [
          "const greeting = 'hello';",
          "console.log(greeting);",
          "showGreeting(greeting);"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "r",
        "description": "Replace the character under the cursor with n without entering Insert mode.",
        "sequence": "rn",
        "code": [
          "const greeting = 'hello';",
          "console.log(greeting);",
          "showGreeting(greeting);"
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
