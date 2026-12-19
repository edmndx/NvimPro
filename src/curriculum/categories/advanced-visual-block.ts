import type { Lesson } from "../schema";

const lessons = [
  {
    "group": "Advanced Visual Block",
    "id": "block-insert",
    "title": "Insert Across Lines",
    "eyebrow": "Advanced Visual Block",
    "summary": "Visual Block plus I inserts at the block's left edge.",
    "detail": "In Normal mode, press Ctrl+v and extend the block with j or k. Press I, type the prefix, and finish with Esc. Neovim applies the text to the other selected lines on Esc and skips lines too short to reach the left edge.",
    "keys": [
      "Ctrl+v",
      "I",
      "Esc"
    ],
    "task": "Select two rows and insert // at the start of the block.",
    "sequence": "<C-v>jI//<Space><Esc>",
    "code": [
      "const alpha = true;",
      "const bravo = true;",
      "const gamma = true;"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Select two rows and insert // at the start of the block. · repetition 1 of 3",
        "code": [
          "const alpha = true;",
          "const bravo = true;",
          "const gamma = true;"
        ]
      },
      {
        "goal": "Select two rows and insert // at the start of the block. · repetition 2 of 3",
        "code": [
          "const first = 'one';",
          "const other = 'two';",
          "const third = 'six';"
        ]
      },
      {
        "goal": "Select two rows and insert // at the start of the block. · repetition 3 of 3",
        "code": [
          "const first = 10;",
          "const other = 20;",
          "const third = 30;"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "Select two rows, press I, type // followed by a space, then press Esc.",
      "replacement": "// ",
      "cursor": [
        1,
        0
      ],
      "hints": [
        "Press Ctrl+v in Normal mode, then j to extend the block down one row.",
        "Press I, type // followed by a space, then press Esc so Neovim applies it to both rows.",
        "Compose the command from: Ctrl+v, j, I, // , Esc."
      ],
      "success": "Insert Across Lines produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": "Ctrl+v",
        "description": "Enter Visual Block mode, then press j to include the next row.",
        "sequence": "<C-v>jI//<Space><Esc>"
      },
      {
        "key": "I",
        "description": "Press I and type the text to insert at the block's left edge.",
        "sequence": "<C-v>jI//<Space><Esc>"
      },
      {
        "key": "Esc",
        "description": "Press Esc to finish the insertion across the selected rows.",
        "sequence": "<C-v>jI//<Space><Esc>"
      }
    ]
  },
  {
    "group": "Advanced Visual Block",
    "id": "block-append",
    "title": "Append Across Lines",
    "eyebrow": "Advanced Visual Block",
    "summary": "Visual Block plus A appends just after the right edge of the selected block on each selected row.",
    "detail": "Press Ctrl+v and extend the block vertically. Press $ before A to append at the end of each row, then type the suffix and press Esc. In Neovim, a rectangular block without $ appends at a fixed column and pads short rows.",
    "keys": [
      "Ctrl+v",
      "A",
      "Esc"
    ],
    "task": "Select two rows and append // ready at each line end.",
    "sequence": "<C-v>j$A<Space>//<Space>ready<Esc>",
    "code": [
      "const alpha = true;",
      "const bravo = true;",
      "const gamma = true;"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Select two rows and append // ready at each line end. · repetition 1 of 3",
        "code": [
          "const alpha = true;",
          "const bravo = true;",
          "const gamma = true;"
        ]
      },
      {
        "goal": "Select two rows and append // ready at each line end. · repetition 2 of 3",
        "code": [
          "const first = 'one';",
          "const other = 'two';",
          "const third = 'six';"
        ]
      },
      {
        "goal": "Select two rows and append // ready at each line end. · repetition 3 of 3",
        "code": [
          "const first = 10;",
          "const other = 20;",
          "const third = 30;"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "Select two rows, extend the block with $, press A, type a space and // ready, then press Esc.",
      "replacement": " // ready",
      "cursor": [
        1,
        0
      ],
      "hints": [
        "Press Ctrl+v in Normal mode, j to include the next row, and $ to track each line's end.",
        "Press A, type a space and // ready, then press Esc.",
        "Compose the command from: Ctrl+v, j, $, A,  // ready, Esc."
      ],
      "success": "Append Across Lines produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": "Ctrl+v",
        "description": "Enter Visual Block mode and extend it to the desired rows.",
        "sequence": "<C-v>j$A<Space>//<Space>ready<Esc>"
      },
      {
        "key": "A",
        "description": "Press $ before A to append at the end of each selected row.",
        "sequence": "<C-v>j$A<Space>//<Space>ready<Esc>"
      },
      {
        "key": "Esc",
        "description": "Press Esc once you have typed the suffix to apply it across the selected rows.",
        "sequence": "<C-v>j$A<Space>//<Space>ready<Esc>"
      }
    ]
  },
  {
    "group": "Advanced Visual Block",
    "id": "block-replace",
    "title": "Replace a Block",
    "eyebrow": "Advanced Visual Block",
    "summary": "Visual Block plus r replaces every selected character with one chosen character.",
    "detail": "With the block selected, press r immediately followed by the replacement character, such as r_. The edit completes in Normal mode as soon as you type that character.",
    "keys": [
      "Ctrl+v",
      "r"
    ],
    "task": "Select the first character of two variable names and replace each with an underscore.",
    "sequence": "<C-v>jr_",
    "code": [
      "const alpha = true;",
      "const bravo = true;",
      "const gamma = true;"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Select the first character of two variable names and replace each with an underscore. · repetition 1 of 3",
        "code": [
          "const alpha = true;",
          "const bravo = true;",
          "const gamma = true;"
        ]
      },
      {
        "goal": "Select the first character of two variable names and replace each with an underscore. · repetition 2 of 3",
        "code": [
          "const first = 'one';",
          "const other = 'two';",
          "const third = 'six';"
        ]
      },
      {
        "goal": "Select the first character of two variable names and replace each with an underscore. · repetition 3 of 3",
        "code": [
          "const first = 10;",
          "const other = 20;",
          "const third = 30;"
        ]
      }
    ],
    "commonMistake": "Make sure you are in Normal mode. If unsure, press Escape once and try the sequence again.",
    "challenge": {
      "instruction": "Select the first character of two variable names and replace each with an underscore.",
      "cursor": [
        1,
        6
      ],
      "hints": [
        "Press Ctrl+v on the first character of the variable name, then j to include the next row.",
        "Press r followed immediately by _ to replace every character in the block.",
        "Compose the command from: Ctrl+v, j, r, _."
      ],
      "success": "Replace a Block produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": "Ctrl+v",
        "description": "Enter Visual Block mode, then extend the selection to the characters to replace.",
        "sequence": "<C-v>jr_"
      },
      {
        "key": "r",
        "description": "Press r and then type one replacement character, such as _.",
        "sequence": "<C-v>jr_"
      }
    ]
  },
  {
    "group": "Advanced Visual Block",
    "id": "advanced-visual-block-review",
    "title": "Advanced Visual Block Review",
    "eyebrow": "Advanced Visual Block",
    "summary": "Review every command introduced in Advanced Visual Block before moving to the next category.",
    "detail": "Review every command introduced in Advanced Visual Block before moving to the next category.",
    "keys": [
      "Ctrl+v",
      "I",
      "Esc",
      "A",
      "r"
    ],
    "task": "",
    "sequence": "<C-v>jI//<Space><Esc>",
    "code": [
      "const alpha = true;",
      "const bravo = true;",
      "const gamma = true;"
    ],
    "tip": "Return to any command in Advanced Visual Block that still requires conscious recall.",
    "reviewOnly": true,
    "reviewItems": [
      {
        "key": "Ctrl+v",
        "description": "Enter Visual Block mode, then press j to include the next row.",
        "sequence": "<C-v>jI//<Space><Esc>",
        "code": [
          "const alpha = true;",
          "const bravo = true;",
          "const gamma = true;"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "I",
        "description": "Press I and type the text to insert at the block's left edge.",
        "sequence": "<C-v>jI//<Space><Esc>",
        "code": [
          "const alpha = true;",
          "const bravo = true;",
          "const gamma = true;"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "Esc",
        "description": "Press Esc to finish the insertion across the selected rows.",
        "sequence": "<C-v>jI//<Space><Esc>",
        "code": [
          "const alpha = true;",
          "const bravo = true;",
          "const gamma = true;"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "A",
        "description": "Press $ before A to append at the end of each selected row.",
        "sequence": "<C-v>j$A<Space>//<Space>ready<Esc>",
        "code": [
          "const alpha = true;",
          "const bravo = true;",
          "const gamma = true;"
        ],
        "cursor": [
          1,
          0
        ]
      },
      {
        "key": "r",
        "description": "Press r and then type one replacement character, such as _.",
        "sequence": "<C-v>jr_",
        "code": [
          "const alpha = true;",
          "const bravo = true;",
          "const gamma = true;"
        ],
        "cursor": [
          1,
          6
        ]
      }
    ],
    "cursor": [
      1,
      0
    ]
  }
] satisfies readonly Lesson[];

export default lessons;
