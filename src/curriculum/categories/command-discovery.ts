import type { Lesson } from "../schema";

const lessons = [
  {
    "group": "Command Discovery",
    "id": "discover-help",
    "title": "Read built-in help",
    "eyebrow": "Command Discovery",
    "summary": "Type :help followed by a topic such as windows, then press Enter. With the cursor on a help tag, Ctrl+] follows it and Ctrl+o jumps back.",
    "detail": "Type :help followed by a topic such as windows, then press Enter. With the cursor on a help tag, Ctrl+] follows it and Ctrl+o jumps back.",
    "keys": [
      ":help topic",
      "Ctrl+]",
      "Ctrl+o"
    ],
    "task": "Open help for windows.",
    "sequence": ":help windows<Enter>",
    "code": [
      "*windows.txt*",
      "Editing with multiple windows",
      "|CTRL-W|"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": ":help topic",
        "description": "Open Neovim's built-in documentation window at the requested topic.",
        "sequence": ":help windows<Enter>"
      },
      {
        "key": "Ctrl+]",
        "description": "Jump to the help tag under the cursor.",
        "sequence": "<C-]>",
        "cursor": [
          2,
          1
        ]
      },
      {
        "key": "Ctrl+o",
        "description": "Return to the previous position in the jump list after following a tag.",
        "sequence": "<C-o>"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "Command Discovery",
    "id": "discover-maps",
    "title": "Inspect active mappings",
    "eyebrow": "Command Discovery",
    "summary": ":map lists Normal, Visual, Select, and operator-pending mappings; :nmap restricts the list to Normal mode and :imap lists Insert mappings.",
    "detail": ":map lists Normal, Visual, Select, and operator-pending mappings; :nmap restricts the list to Normal mode and :imap lists Insert mappings.",
    "keys": [
      ":map",
      ":nmap",
      ":imap"
    ],
    "task": "List Normal-mode mappings.",
    "sequence": ":nmap<Enter>",
    "code": [
      "n  <Space>ff  Telescope find_files",
      "n  <C-n>      NvimTreeToggle",
      "-- active mappings"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": ":map",
        "description": "List mappings active in Normal, Visual, Select, and operator-pending modes.",
        "sequence": ":map<Enter>"
      },
      {
        "key": ":nmap",
        "description": "List mappings active specifically in Normal mode.",
        "sequence": ":nmap<Enter>"
      },
      {
        "key": ":imap",
        "description": "List mappings active specifically in Insert mode.",
        "sequence": ":imap<Enter>"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "Command Discovery",
    "id": "discover-map-source",
    "title": "Find who defined a mapping",
    "eyebrow": "Command Discovery",
    "summary": "Choose the mapping's mode and pass the key notation as an argument. Type :verbose nmap <leader>ff and press Enter to inspect the Normal-mode mapping and its source.",
    "detail": "In Ex mapping commands, write key notation such as <leader>ff (or literal <Space>ff) rather than pressing the Spacebar, because extra command-line spaces are ignored and would query ff instead.",
    "keys": [
      ":verbose map {key}"
    ],
    "task": "Inspect the Normal-mode <leader>ff mapping and its source with :verbose nmap <leader>ff.",
    "sequence": ":verbose nmap <leader>ff<Enter>",
    "code": [
      "<Space>ff -> Telescope find_files",
      "Last set from .../nvchad/mappings.lua",
      ""
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": ":verbose map {key}",
        "description": "Type :verbose nmap <leader>ff and press Enter to see what <leader>ff maps to and which file defined it.",
        "sequence": ":verbose nmap <leader>ff<Enter>"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "Command Discovery",
    "id": "discover-whichkey",
    "title": "Browse mappings with WhichKey",
    "eyebrow": "Command Discovery",
    "summary": "In Normal mode, Space w K with uppercase K lists all mappings. Space w k with lowercase k prompts for a prefix in key notation, such as <leader>f.",
    "detail": "NVChad passes your Space w k prompt input directly to :WhichKey, so type key notation such as <leader>f (not a raw leading Spacebar, which :WhichKey ignores) and press Enter.",
    "keys": [
      "Space wK",
      "Space wk"
    ],
    "task": "Open the complete WhichKey mapping list.",
    "sequence": "<Space>wK",
    "code": [
      "WhichKey",
      "  f  find",
      "  h  git hunks"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "Space wK",
        "description": "In Normal mode, open the full WhichKey popup of active keymaps.",
        "sequence": "<Space>wK"
      },
      {
        "key": "Space wk",
        "description": "Open NVChad's WhichKey query prompt, type <leader>f as key notation, and press Enter.",
        "sequence": "<Space>wk<leader>f<Enter>"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "Command Discovery",
    "id": "discover-nvcheatsheet",
    "title": "Open NvCheatsheet",
    "eyebrow": "Command Discovery",
    "summary": "Space c h shows NVChad mappings that have descriptions.",
    "detail": "Space c h shows NVChad mappings that have descriptions.",
    "keys": [
      "Space ch"
    ],
    "task": "Open NvCheatsheet.",
    "sequence": "<Space>ch",
    "code": [
      "NvCheatsheet",
      "  General",
      "  Telescope"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "Space ch",
        "description": "Space c h shows NVChad mappings that have descriptions.",
        "sequence": "<Space>ch"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "Command Discovery",
    "id": "discover-plugin-help",
    "title": "Ask the active plugin",
    "eyebrow": "Command Discovery",
    "summary": "Focus the plugin window first. Use g? in NvimTree or ? in Trouble. In Telescope, press Esc to leave picker Insert mode, then ? in picker Normal mode.",
    "detail": "Focus the plugin window first. Use g? in NvimTree or ? in Trouble. In Telescope, press Esc to leave picker Insert mode, then ? in picker Normal mode.",
    "keys": [
      "g?",
      "?"
    ],
    "task": "Open the active plugin's local help.",
    "sequence": "g?",
    "code": [
      "Plugin-local mappings",
      "  key  action",
      "  context matters"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "g?",
        "description": "With NvimTree focused, toggle NvimTree's local mapping help.",
        "sequence": "g?"
      },
      {
        "key": "?",
        "description": "Open local keymap help in Trouble, or in Telescope after pressing Esc to enter picker Normal mode.",
        "sequence": "?"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "Command Discovery",
    "id": "discover-provenance",
    "title": "Classify a shortcut",
    "eyebrow": "Command Discovery",
    "summary": "Check whether a key is native Neovim, an NVChad default, a plugin-local mapping, or a custom mapping before relying on it.",
    "detail": "Check whether a key is native Neovim, an NVChad default, a plugin-local mapping, or a custom mapping before relying on it.",
    "keys": [
      ":verbose map {key}",
      "Space ch",
      "?"
    ],
    "task": "Open verbose mappings before relying on a shortcut.",
    "sequence": ":verbose map<Enter>",
    "code": [
      "mapping source",
      "  custom gitsigns on_attach",
      "  buffer-local"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": ":verbose map {key}",
        "description": "Type :verbose nmap <leader>ff and press Enter to inspect where <leader>ff was defined.",
        "sequence": ":verbose nmap <leader>ff<Enter>"
      },
      {
        "key": "Space ch",
        "description": "Open NvCheatsheet to check NVChad and custom mappings that carry a desc label.",
        "sequence": "<Space>ch"
      },
      {
        "key": "?",
        "description": "Inspect buffer-local shortcuts inside panels such as Trouble or Telescope Normal mode.",
        "sequence": "?"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "Command Discovery",
    "id": "command-discovery-review",
    "title": "Command Discovery Review",
    "eyebrow": "Command Discovery",
    "summary": "Review every command introduced in Command Discovery before moving to the next category.",
    "detail": "Review every command introduced in Command Discovery before moving to the next category.",
    "keys": [
      ":help topic",
      "Ctrl+]",
      "Ctrl+o",
      ":map",
      ":nmap",
      ":imap",
      ":verbose map {key}",
      "Space wK",
      "Space wk",
      "Space ch",
      "g?",
      "?"
    ],
    "task": "",
    "sequence": ":help windows<Enter>",
    "code": [
      "*windows.txt*",
      "Editing with multiple windows",
      "|CTRL-W|"
    ],
    "tip": "Return to any command in Command Discovery that still requires conscious recall.",
    "reviewOnly": true,
    "reviewItems": [
      {
        "key": ":help topic",
        "description": "Type :help followed by a topic such as windows, then press Enter. With the cursor on a help tag, Ctrl+] follows it and Ctrl+o jumps back.",
        "sequence": ":help windows<Enter>",
        "code": [
          "*windows.txt*",
          "Editing with multiple windows",
          "|CTRL-W|"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Ctrl+]",
        "description": "Type :help followed by a topic such as windows, then press Enter. With the cursor on a help tag, Ctrl+] follows it and Ctrl+o jumps back.",
        "sequence": "<C-]>",
        "code": [
          "*windows.txt*",
          "Editing with multiple windows",
          "|CTRL-W|"
        ],
        "cursor": [
          2,
          1
        ],
        "language": "text"
      },
      {
        "key": "Ctrl+o",
        "description": "Type :help followed by a topic such as windows, then press Enter. With the cursor on a help tag, Ctrl+] follows it and Ctrl+o jumps back.",
        "sequence": "<C-o>",
        "code": [
          "*windows.txt*",
          "Editing with multiple windows",
          "|CTRL-W|"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": ":map",
        "description": ":map lists Normal, Visual, Select, and operator-pending mappings; :nmap restricts the list to Normal mode and :imap lists Insert mappings.",
        "sequence": ":map<Enter>",
        "code": [
          "n  <Space>ff  Telescope find_files",
          "n  <C-n>      NvimTreeToggle",
          "-- active mappings"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": ":nmap",
        "description": ":map lists Normal, Visual, Select, and operator-pending mappings; :nmap restricts the list to Normal mode and :imap lists Insert mappings.",
        "sequence": ":nmap<Enter>",
        "code": [
          "n  <Space>ff  Telescope find_files",
          "n  <C-n>      NvimTreeToggle",
          "-- active mappings"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": ":imap",
        "description": ":map lists Normal, Visual, Select, and operator-pending mappings; :nmap restricts the list to Normal mode and :imap lists Insert mappings.",
        "sequence": ":imap<Enter>",
        "code": [
          "n  <Space>ff  Telescope find_files",
          "n  <C-n>      NvimTreeToggle",
          "-- active mappings"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": ":verbose map {key}",
        "description": "Type :verbose nmap <leader>ff and press Enter to see what <leader>ff maps to and which file defined it.",
        "sequence": ":verbose nmap <leader>ff<Enter>",
        "code": [
          "<Space>ff -> Telescope find_files",
          "Last set from .../nvchad/mappings.lua",
          ""
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Space wK",
        "description": "In Normal mode, open the full WhichKey popup of active keymaps.",
        "sequence": "<Space>wK",
        "code": [
          "WhichKey",
          "  f  find",
          "  h  git hunks"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Space wk",
        "description": "Open NVChad's WhichKey query prompt, type <leader>f as key notation, and press Enter.",
        "sequence": "<Space>wk<leader>f<Enter>",
        "code": [
          "WhichKey",
          "  f  find",
          "  h  git hunks"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Space ch",
        "description": "Space c h shows NVChad mappings that have descriptions.",
        "sequence": "<Space>ch",
        "code": [
          "NvCheatsheet",
          "  General",
          "  Telescope"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "g?",
        "description": "Focus the plugin window first. Use g? in NvimTree or ? in Trouble. In Telescope, press Esc to leave picker Insert mode, then ? in picker Normal mode.",
        "sequence": "g?",
        "code": [
          "Plugin-local mappings",
          "  key  action",
          "  context matters"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "?",
        "description": "Focus the plugin window first. Use g? in NvimTree or ? in Trouble. In Telescope, press Esc to leave picker Insert mode, then ? in picker Normal mode.",
        "sequence": "?",
        "code": [
          "Plugin-local mappings",
          "  key  action",
          "  context matters"
        ],
        "cursor": [
          0,
          0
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
