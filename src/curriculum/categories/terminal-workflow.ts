import type { Lesson } from "../schema";

const lessons = [
  {
    "group": "Terminal Workflow",
    "id": "new-terminal-splits",
    "title": "Create split terminals",
    "eyebrow": "Terminal Workflow",
    "summary": "In Normal mode, Space h creates a horizontal terminal and Space v creates a vertical terminal.",
    "detail": "In Normal mode, Space h creates a horizontal terminal and Space v creates a vertical terminal.",
    "keys": [
      "Space h",
      "Space v"
    ],
    "task": "Create a new horizontal terminal.",
    "sequence": "<Space>h",
    "code": [
      "editor",
      "-----------------------------",
      "$ npm test"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "Space h",
        "description": "Open a new horizontal terminal split in Normal mode.",
        "sequence": "<Space>h"
      },
      {
        "key": "Space v",
        "description": "Open a new vertical terminal split in Normal mode.",
        "sequence": "<Space>v"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "Terminal Workflow",
    "id": "toggle-terminal-splits",
    "title": "Toggle reusable split terminals",
    "eyebrow": "Terminal Workflow",
    "summary": "Alt+h and Alt+v show or hide persistent horizontal and vertical terminals when the host terminal forwards those Alt chords.",
    "detail": "NVChad defines these mappings in Normal and Terminal modes, but terminal or operating-system shortcuts can intercept Alt combinations before Neovim receives them.",
    "keys": [
      "Alt+h",
      "Alt+v"
    ],
    "task": "Toggle the horizontal terminal, then the vertical terminal.",
    "sequence": "<A-h><A-v>",
    "code": [
      "$ npm run dev",
      "$ git status",
      "-- reusable terminal buffers"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "Alt+h",
        "description": "Show or hide NVChad's persistent horizontal terminal when the host terminal forwards Alt+h.",
        "sequence": "<A-h>"
      },
      {
        "key": "Alt+v",
        "description": "Show or hide NVChad's persistent vertical terminal when the host terminal forwards Alt+v.",
        "sequence": "<A-v>"
      }
    ],
    "cursor": [
      0,
      2
    ],
    "language": "text"
  },
  {
    "group": "Terminal Workflow",
    "id": "terminal",
    "title": "Toggle a floating terminal",
    "eyebrow": "Terminal Workflow",
    "summary": "Alt+i opens or hides NVChad's reusable floating terminal when the host terminal forwards that Alt chord.",
    "detail": "The same shortcut restores the same toggleable terminal; configure the host terminal if Neovim never receives Alt+i.",
    "keys": [
      "Alt+i"
    ],
    "task": "Toggle the floating terminal.",
    "sequence": "<A-i>",
    "code": [
      "╭─ Floating terminal ─────────╮",
      "│ $ npm run dev              │",
      "╰────────────────────────────╯"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "Alt+i",
        "description": "Alt+i opens or hides NVChad's reusable floating terminal when the host terminal forwards that Alt chord.",
        "sequence": "<A-i>"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "Terminal Workflow",
    "id": "terminal-mode",
    "title": "Control Terminal mode",
    "eyebrow": "Terminal Workflow",
    "summary": "With a terminal buffer focused, press i in Normal mode to send input to the shell. NVChad maps Ctrl+x to return to Normal mode.",
    "detail": "With a terminal buffer focused, press i in Normal mode to send input to the shell. NVChad maps Ctrl+x to return to Normal mode.",
    "keys": [
      "i",
      "Ctrl+x"
    ],
    "task": "Enter Terminal mode, then return to Normal mode.",
    "sequence": "i<C-x>",
    "code": [
      "$ echo ready",
      "ready",
      "$ "
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "i",
        "description": "In a terminal buffer's Normal mode, enter Terminal input mode.",
        "sequence": "i"
      },
      {
        "key": "Ctrl+x",
        "description": "In Terminal input mode, Ctrl+x returns to Normal mode in NVChad. In plain Neovim, press Ctrl+Backslash then Ctrl+n.",
        "sequence": "<C-x>"
      }
    ],
    "cursor": [
      0,
      2
    ],
    "language": "text"
  },
  {
    "group": "Terminal Workflow",
    "id": "recover-terminals",
    "title": "Recover a hidden terminal",
    "eyebrow": "Terminal Workflow",
    "summary": "In Normal mode, Space p t opens NVChad's terminal picker. Select a hidden terminal and press Enter to show it again.",
    "detail": "In Normal mode, Space p t opens NVChad's terminal picker. Select a hidden terminal and press Enter to show it again.",
    "keys": [
      "Space pt"
    ],
    "task": "Open the hidden-terminal picker.",
    "sequence": "<Space>pt",
    "code": [
      "> Terminal buffers",
      "  1: npm run dev",
      "  2: git status"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "Space pt",
        "description": "In Normal mode, Space p t opens NVChad's terminal picker. Select a hidden terminal and press Enter to show it again.",
        "sequence": "<Space>pt"
      }
    ],
    "cursor": [
      1,
      2
    ],
    "language": "text"
  },
  {
    "group": "Terminal Workflow",
    "id": "end-terminal",
    "title": "End or close a terminal",
    "eyebrow": "Terminal Workflow",
    "summary": "Type exit and press Enter at the shell prompt to end the process. To hide the terminal with its process still running, use Ctrl+x then Space x with NVChad tabufline enabled.",
    "detail": "To return to a hidden terminal, press Space p t in Normal mode, pick the terminal, and press Enter.",
    "keys": [
      "exit",
      "Ctrl+x",
      "Space x"
    ],
    "task": "Leave Terminal input mode and hide the terminal with NVChad tabufline.",
    "sequence": "<C-x><Space>x",
    "code": [
      "$ echo task-ready",
      "task-ready",
      "$ "
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "exit",
        "description": "In Terminal input mode, send exit and Enter to end the shell process.",
        "sequence": "exit<Enter>"
      },
      {
        "key": "Ctrl+x",
        "description": "In Terminal input mode, Ctrl+x returns to Normal mode in NVChad. In plain Neovim, press Ctrl+Backslash then Ctrl+n.",
        "sequence": "<C-x>"
      },
      {
        "key": "Space x",
        "description": "Use Ctrl+x in Terminal input mode and Space x in Normal mode with NVChad tabufline enabled. The shell keeps running.",
        "sequence": "<C-x><Space>x"
      }
    ],
    "cursor": [
      2,
      1
    ],
    "language": "text"
  },
  {
    "group": "Terminal Workflow",
    "id": "terminal-workflow-review",
    "title": "Terminal Workflow Review",
    "eyebrow": "Terminal Workflow",
    "summary": "Review every command introduced in Terminal Workflow before moving to the next category.",
    "detail": "Review every command introduced in Terminal Workflow before moving to the next category.",
    "keys": [
      "Space h",
      "Space v",
      "Alt+h",
      "Alt+v",
      "Alt+i",
      "i",
      "Ctrl+x",
      "Space pt",
      "exit",
      "Space x"
    ],
    "task": "",
    "sequence": "<Space>h",
    "code": [
      "editor",
      "-----------------------------",
      "$ npm test"
    ],
    "tip": "Return to any command in Terminal Workflow that still requires conscious recall.",
    "reviewOnly": true,
    "reviewItems": [
      {
        "key": "Space h",
        "description": "In Normal mode, Space h creates a horizontal terminal and Space v creates a vertical terminal.",
        "sequence": "<Space>h",
        "code": [
          "editor",
          "-----------------------------",
          "$ npm test"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Space v",
        "description": "In Normal mode, Space h creates a horizontal terminal and Space v creates a vertical terminal.",
        "sequence": "<Space>v",
        "code": [
          "editor",
          "-----------------------------",
          "$ npm test"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Alt+h",
        "description": "Alt+h and Alt+v show or hide persistent horizontal and vertical terminals when the host terminal forwards those Alt chords.",
        "sequence": "<A-h>",
        "code": [
          "$ npm run dev",
          "$ git status",
          "-- reusable terminal buffers"
        ],
        "cursor": [
          0,
          2
        ],
        "language": "text"
      },
      {
        "key": "Alt+v",
        "description": "Alt+h and Alt+v show or hide persistent horizontal and vertical terminals when the host terminal forwards those Alt chords.",
        "sequence": "<A-v>",
        "code": [
          "$ npm run dev",
          "$ git status",
          "-- reusable terminal buffers"
        ],
        "cursor": [
          0,
          2
        ],
        "language": "text"
      },
      {
        "key": "Alt+i",
        "description": "Alt+i opens or hides NVChad's reusable floating terminal when the host terminal forwards that Alt chord.",
        "sequence": "<A-i>",
        "code": [
          "╭─ Floating terminal ─────────╮",
          "│ $ npm run dev              │",
          "╰────────────────────────────╯"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "i",
        "description": "In a terminal buffer's Normal mode, enter Terminal input mode.",
        "sequence": "i",
        "code": [
          "$ echo ready",
          "ready",
          "$ "
        ],
        "cursor": [
          0,
          2
        ],
        "language": "text"
      },
      {
        "key": "Ctrl+x",
        "description": "In Terminal input mode, Ctrl+x returns to Normal mode in NVChad. In plain Neovim, press Ctrl+Backslash then Ctrl+n.",
        "sequence": "<C-x>",
        "code": [
          "$ echo ready",
          "ready",
          "$ "
        ],
        "cursor": [
          0,
          2
        ],
        "language": "text"
      },
      {
        "key": "Space pt",
        "description": "In Normal mode, Space p t opens NVChad's terminal picker. Select a hidden terminal and press Enter to show it again.",
        "sequence": "<Space>pt",
        "code": [
          "> Terminal buffers",
          "  1: npm run dev",
          "  2: git status"
        ],
        "cursor": [
          1,
          2
        ],
        "language": "text"
      },
      {
        "key": "exit",
        "description": "In Terminal input mode, send exit and Enter to end the shell process.",
        "sequence": "exit<Enter>",
        "code": [
          "$ echo task-ready",
          "task-ready",
          "$ "
        ],
        "cursor": [
          2,
          1
        ],
        "language": "text"
      },
      {
        "key": "Space x",
        "description": "Use Ctrl+x in Terminal input mode and Space x in Normal mode with NVChad tabufline enabled. The shell keeps running.",
        "sequence": "<C-x><Space>x",
        "code": [
          "$ echo task-ready",
          "task-ready",
          "$ "
        ],
        "cursor": [
          2,
          1
        ],
        "language": "text"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  }
] satisfies readonly Lesson[];

export default lessons;
