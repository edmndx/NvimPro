import type { Lesson } from "../schema";

const lessons = [
  {
    "group": "NVChad Workflow",
    "id": "themes",
    "title": "Switch themes live",
    "eyebrow": "NVChad Workflow",
    "summary": "In Normal mode, Space t h opens NVChad's Base46 theme picker. Highlight a theme to preview it and press Enter to save the selection.",
    "detail": "In Normal mode, Space t h opens NVChad's Base46 theme picker. Highlight a theme to preview it and press Enter to save the selection.",
    "keys": [
      "Space th"
    ],
    "task": "Open the NVChad theme picker.",
    "sequence": "<Space>th",
    "code": [
      "> Themes",
      "  onedark",
      "  catppuccin",
      "  gruvchad"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "Space th",
        "description": "In Normal mode, Space t h opens NVChad's Base46 theme picker. Highlight a theme to preview it and press Enter to save the selection.",
        "sequence": "<Space>th"
      }
    ],
    "cursor": [
      1,
      2
    ],
    "language": "text"
  },
  {
    "group": "NVChad Workflow",
    "id": "cheatsheet",
    "title": "Ask NVChad",
    "eyebrow": "NVChad Workflow",
    "summary": "Press Space c h in Normal mode to open NvCheatsheet. Mappings with descriptions can appear in the cheatsheet.",
    "detail": "Press Space c h in Normal mode to open NvCheatsheet. Mappings with descriptions can appear in the cheatsheet.",
    "keys": [
      "Space ch"
    ],
    "task": "Open NvCheatsheet.",
    "sequence": "<Space>ch",
    "code": [
      "╭─ General ───╮ ╭─ Telescope ─╮",
      "│ Ctrl+n tree │ │ Spc ff files │",
      "╰─────────────╯ ╰──────────────╯"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "Space ch",
        "description": "Press Space c h in Normal mode to open NvCheatsheet. Mappings with descriptions can appear in the cheatsheet.",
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
    "group": "NVChad Workflow",
    "id": "nvchad-workflow-review",
    "title": "NVChad Workflow Review",
    "eyebrow": "NVChad Workflow",
    "summary": "Review every command introduced in NVChad Workflow before moving to the next category.",
    "detail": "Review every command introduced in NVChad Workflow before moving to the next category.",
    "keys": [
      "Space th",
      "Space ch"
    ],
    "task": "",
    "sequence": "<Space>th",
    "code": [
      "> Themes",
      "  onedark",
      "  catppuccin",
      "  gruvchad"
    ],
    "tip": "Return to any command in NVChad Workflow that still requires conscious recall.",
    "reviewOnly": true,
    "reviewItems": [
      {
        "key": "Space th",
        "description": "In Normal mode, Space t h opens NVChad's Base46 theme picker. Highlight a theme to preview it and press Enter to save the selection.",
        "sequence": "<Space>th",
        "code": [
          "> Themes",
          "  onedark",
          "  catppuccin",
          "  gruvchad"
        ],
        "cursor": [
          1,
          2
        ],
        "language": "text"
      },
      {
        "key": "Space ch",
        "description": "Press Space c h in Normal mode to open NvCheatsheet. Mappings with descriptions can appear in the cheatsheet.",
        "sequence": "<Space>ch",
        "code": [
          "╭─ General ───╮ ╭─ Telescope ─╮",
          "│ Ctrl+n tree │ │ Spc ff files │",
          "╰─────────────╯ ╰──────────────╯"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      }
    ],
    "cursor": [
      1,
      2
    ],
    "language": "text"
  }
] satisfies readonly Lesson[];

export default lessons;
