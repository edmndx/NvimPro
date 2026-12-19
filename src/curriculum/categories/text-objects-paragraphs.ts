import type { Lesson } from "../schema";

const lessons = [
  {
    "group": "Text Objects - Paragraphs",
    "id": "delete-inside-paragraph",
    "title": "Delete Inside Paragraph",
    "eyebrow": "Text Objects - Paragraphs",
    "summary": "dip deletes paragraph text while leaving surrounding blank-line structure.",
    "detail": "Put the cursor on a text line within the paragraph and type dip. In Neovim, starting on the blank separator instead targets the blank lines.",
    "keys": [
      "d",
      "i",
      "p"
    ],
    "task": "Practice delete inside paragraph.",
    "sequence": "dip",
    "code": [
      "/*",
      "",
      "Configure the interface.",
      "Apply the selected theme.",
      "",
      "Configure the language server.",
      "Enable diagnostics.",
      "",
      "*/"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Practice delete inside paragraph. · repetition 1 of 3",
        "code": [
          "/*",
          "",
          "Configure the interface.",
          "Apply the selected theme.",
          "",
          "Configure the language server.",
          "Enable diagnostics.",
          "",
          "*/"
        ]
      },
      {
        "goal": "Practice delete inside paragraph. · repetition 2 of 3",
        "code": [
          "/*",
          "",
          "Configure the theme.",
          "Keep the border enabled.",
          "",
          "Configure diagnostics.",
          "Keep the server enabled.",
          "",
          "*/"
        ]
      },
      {
        "goal": "Practice delete inside paragraph. · repetition 3 of 3",
        "code": [
          "/*",
          "",
          "First configuration block.",
          "Load the editor options.",
          "",
          "Second configuration block.",
          "Load the key mappings.",
          "",
          "*/"
        ]
      }
    ],
    "commonMistake": "Keep the order operator → inside/around → object. For example: d + i + w.",
    "challenge": {
      "instruction": "Practice delete inside paragraph.",
      "cursor": [
        2,
        0
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Compose the command from: d, i, p."
      ],
      "success": "Delete Inside Paragraph produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": "d",
        "description": "Start the delete operator and wait for a paragraph text object.",
        "sequence": "dip"
      },
      {
        "key": "i",
        "description": "Select only the inner paragraph lines, leaving surrounding blank lines intact.",
        "sequence": "dip"
      },
      {
        "key": "p",
        "description": "Delete the contiguous non-blank lines of the current paragraph with dip.",
        "sequence": "dip"
      }
    ]
  },
  {
    "group": "Text Objects - Paragraphs",
    "id": "delete-around-paragraph",
    "title": "Delete Around Paragraph",
    "eyebrow": "Text Objects - Paragraphs",
    "summary": "dap deletes the current paragraph and adjacent blank lines, preferring the blank lines after it.",
    "detail": "Start on a text line within the paragraph to include its surrounding separator. A blank-line start can include the next paragraph in Neovim.",
    "keys": [
      "d",
      "a",
      "p"
    ],
    "task": "Practice delete around paragraph.",
    "sequence": "dap",
    "code": [
      "/*",
      "",
      "Configure the interface.",
      "Apply the selected theme.",
      "",
      "Configure the language server.",
      "Enable diagnostics.",
      "",
      "*/"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Practice delete around paragraph. · repetition 1 of 3",
        "code": [
          "/*",
          "",
          "Configure the interface.",
          "Apply the selected theme.",
          "",
          "Configure the language server.",
          "Enable diagnostics.",
          "",
          "*/"
        ]
      },
      {
        "goal": "Practice delete around paragraph. · repetition 2 of 3",
        "code": [
          "/*",
          "",
          "Configure the theme.",
          "Keep the border enabled.",
          "",
          "Configure diagnostics.",
          "Keep the server enabled.",
          "",
          "*/"
        ]
      },
      {
        "goal": "Practice delete around paragraph. · repetition 3 of 3",
        "code": [
          "/*",
          "",
          "First configuration block.",
          "Load the editor options.",
          "",
          "Second configuration block.",
          "Load the key mappings.",
          "",
          "*/"
        ]
      }
    ],
    "commonMistake": "Keep the order operator → inside/around → object. For example: d + i + w.",
    "challenge": {
      "instruction": "Practice delete around paragraph.",
      "cursor": [
        2,
        0
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Compose the command from: d, a, p."
      ],
      "success": "Delete Around Paragraph produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": "d",
        "description": "Start the delete operator and wait for a paragraph text object.",
        "sequence": "dap"
      },
      {
        "key": "a",
        "description": "Include the adjacent blank-line separator along with the paragraph.",
        "sequence": "dap"
      },
      {
        "key": "p",
        "description": "Delete the current paragraph and its trailing (or leading) blank lines with dap.",
        "sequence": "dap"
      }
    ]
  },
  {
    "group": "Text Objects - Paragraphs",
    "id": "change-inside-paragraph",
    "title": "Change Inside Paragraph",
    "eyebrow": "Text Objects - Paragraphs",
    "summary": "cip replaces paragraph contents and enters Insert mode.",
    "detail": "Start on a text line in the paragraph and type cip. Inner-paragraph edits work linewise. Type the replacement into the resulting line, then press Esc.",
    "keys": [
      "c",
      "i",
      "p"
    ],
    "task": "Change inside a paragraph, then escape.",
    "sequence": "cipConfiguration updated.<Esc>",
    "code": [
      "/*",
      "",
      "Configure the interface.",
      "Apply the selected theme.",
      "",
      "Configure the language server.",
      "Enable diagnostics.",
      "",
      "*/"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Change inside a paragraph, then escape. · repetition 1 of 3",
        "code": [
          "/*",
          "",
          "Configure the interface.",
          "Apply the selected theme.",
          "",
          "Configure the language server.",
          "Enable diagnostics.",
          "",
          "*/"
        ]
      },
      {
        "goal": "Change inside a paragraph, then escape. · repetition 2 of 3",
        "code": [
          "/*",
          "",
          "Configure the theme.",
          "Keep the border enabled.",
          "",
          "Configure diagnostics.",
          "Keep the server enabled.",
          "",
          "*/"
        ]
      },
      {
        "goal": "Change inside a paragraph, then escape. · repetition 3 of 3",
        "code": [
          "/*",
          "",
          "First configuration block.",
          "Load the editor options.",
          "",
          "Second configuration block.",
          "Load the key mappings.",
          "",
          "*/"
        ]
      }
    ],
    "commonMistake": "Keep the order operator → inside/around → object. For example: d + i + w.",
    "challenge": {
      "instruction": "Change inside a paragraph, then escape. Enter “Configuration updated.” where text is requested.",
      "replacement": "Configuration updated.",
      "cursor": [
        2,
        0
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Enter “Configuration updated.” before returning to Normal mode."
      ],
      "success": "The buffer now contains “Configuration updated.” in the intended location."
    },
    "reviewItems": [
      {
        "key": "c",
        "description": "Start the change operator to replace the paragraph lines and enter Insert mode.",
        "sequence": "cipConfiguration updated.<Esc>"
      },
      {
        "key": "i",
        "description": "Preserve surrounding blank lines while replacing the inner paragraph.",
        "sequence": "cipConfiguration updated.<Esc>"
      },
      {
        "key": "p",
        "description": "Replace the current paragraph with Configuration updated. and press Esc.",
        "sequence": "cipConfiguration updated.<Esc>"
      }
    ]
  },
  {
    "group": "Text Objects - Paragraphs",
    "id": "paragraphs-review",
    "title": "Paragraphs Review",
    "eyebrow": "Text Objects - Paragraphs",
    "summary": "Review deletion and replacement across entire paragraphs.",
    "detail": "Review deletion and replacement across entire paragraphs.",
    "keys": [
      "dip",
      "dap",
      "cip"
    ],
    "task": "Practice each listed operation separately from a fresh copy of the fixture.",
    "sequence": "dip",
    "code": [
      "/*",
      "",
      "Configure the interface.",
      "Apply the selected theme.",
      "",
      "Configure the language server.",
      "Enable diagnostics.",
      "",
      "*/"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Practice each listed operation separately from a fresh copy of the fixture. · repetition 1 of 3",
        "code": [
          "/*",
          "",
          "Configure the interface.",
          "Apply the selected theme.",
          "",
          "Configure the language server.",
          "Enable diagnostics.",
          "",
          "*/"
        ]
      },
      {
        "goal": "Practice each listed operation separately from a fresh copy of the fixture. · repetition 2 of 3",
        "code": [
          "/*",
          "",
          "Configure the theme.",
          "Keep the border enabled.",
          "",
          "Configure diagnostics.",
          "Keep the server enabled.",
          "",
          "*/"
        ]
      },
      {
        "goal": "Practice each listed operation separately from a fresh copy of the fixture. · repetition 3 of 3",
        "code": [
          "/*",
          "",
          "First configuration block.",
          "Load the editor options.",
          "",
          "Second configuration block.",
          "Load the key mappings.",
          "",
          "*/"
        ]
      }
    ],
    "commonMistake": "Keep the order operator → inside/around → object. For example: d + i + w.",
    "challenge": {
      "instruction": "Practice each listed operation separately from a fresh copy of the fixture.",
      "cursor": [
        2,
        0
      ],
      "hints": [
        "Begin with dip.",
        "Read the command as operator, inside/around, then object.",
        "Compose the command from: dip, dap, cip."
      ],
      "success": "Paragraphs Review produced the requested buffer and cursor state."
    },
    "reviewOnly": true,
    "reviewItems": [
      {
        "key": "dip",
        "description": "Delete the indicated object.",
        "sequence": "dip"
      },
      {
        "key": "dap",
        "description": "Delete the indicated object.",
        "sequence": "dap"
      },
      {
        "key": "cip",
        "description": "Change the indicated object to updated.",
        "sequence": "cipupdated<Esc>"
      }
    ]
  }
] satisfies readonly Lesson[];

export default lessons;
