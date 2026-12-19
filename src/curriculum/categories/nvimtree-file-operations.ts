import type { Lesson } from "../schema";

const lessons = [
  {
    "group": "NvimTree File Operations",
    "id": "tree-create",
    "title": "Create files and directories",
    "eyebrow": "NvimTree File Operations",
    "summary": "With NvimTree focused, press a, append the name to the prefilled directory, and press Enter. End with a path separator to create a directory.",
    "detail": "The prompt starts with the selected directory or with the parent of a selected file. In the drill, append src/new-file.js to the project root. If the real tree hides its root row, select src and append new-file.js instead.",
    "keys": [
      "a"
    ],
    "task": "With the project root selected, create src/new-file.js through NvimTree's prompt.",
    "sequence": "asrc/new-file.js<Enter>",
    "code": [
      "project/  <- root selected",
      "  src/",
      "    components/"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "a",
        "description": "With the project root selected, press a, append src/new-file.js, and press Enter.",
        "sequence": "asrc/new-file.js<Enter>"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "NvimTree File Operations",
    "id": "tree-rename",
    "title": "Rename tree items",
    "eyebrow": "NvimTree File Operations",
    "summary": "With NvimTree focused, r replaces the full filename and e replaces the basename while keeping the extension. Clear the default input with Ctrl+u, then type the new name and press Enter.",
    "detail": "With NvimTree focused, r replaces the full filename and e replaces the basename while keeping the extension. Clear the default input with Ctrl+u, then type the new name and press Enter.",
    "keys": [
      "r",
      "e"
    ],
    "task": "Rename the selected file to new-name.ts and confirm it.",
    "sequence": "r<C-u>new-name.ts<Enter>",
    "code": [
      "src/",
      "  old-name.ts  <- cursor",
      "  App.tsx"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "r",
        "description": "Clear the prefilled filename, type new-name.ts, and confirm the rename.",
        "sequence": "r<C-u>new-name.ts<Enter>"
      },
      {
        "key": "e",
        "description": "Clear the prefilled basename and enter new-name; the existing extension is retained.",
        "sequence": "e<C-u>new-name<Enter>"
      }
    ],
    "cursor": [
      1,
      2
    ],
    "language": "text"
  },
  {
    "group": "NvimTree File Operations",
    "id": "tree-copy-move",
    "title": "Copy or move tree items",
    "eyebrow": "NvimTree File Operations",
    "summary": "Use c to mark a copy or x to mark a move, select the destination directory, then press p to apply it.",
    "detail": "If the cursor is on a file, p pastes into that file's parent directory. In this drill, j moves to the destination row after x.",
    "keys": [
      "c",
      "x",
      "p"
    ],
    "task": "Cut the selected item and paste it at a destination.",
    "sequence": "xjp",
    "code": [
      "src/",
      "  draft.ts  <- cut",
      "archive/    <- paste"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "c",
        "description": "Copy the selected tree item to NvimTree's clipboard; navigate to a destination before p.",
        "sequence": "c"
      },
      {
        "key": "x",
        "description": "Cut the selected tree item; navigate to a destination before p.",
        "sequence": "x"
      },
      {
        "key": "p",
        "description": "With an item already copied or cut, paste into the selected directory or the selected file's parent directory.",
        "sequence": "p",
        "cursor": [
          2,
          0
        ]
      }
    ],
    "cursor": [
      1,
      2
    ],
    "language": "text"
  },
  {
    "group": "NvimTree File Operations",
    "id": "tree-delete",
    "title": "Delete or trash tree items",
    "eyebrow": "NvimTree File Operations",
    "summary": "d deletes after confirmation while D uses the configured system trash integration.",
    "detail": "With NvimTree's default text confirmation, Ctrl+u clears the prefilled n. Type y and press Enter. A selection-based prompt uses its own controls. D requires an available, configured trash command and also asks for confirmation by default.",
    "keys": [
      "d",
      "D"
    ],
    "task": "Delete the selected file and accept the confirmation.",
    "sequence": "d<C-u>y<Enter>",
    "code": [
      "src/",
      "  obsolete.ts  <- cursor",
      "  keep.ts"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "d",
        "description": "At the default No confirmation, clear the prompt with Ctrl+u, type y, then press Enter to permanently delete the selected fixture file.",
        "sequence": "d<C-u>y<Enter>"
      },
      {
        "key": "D",
        "description": "With an installed trash command, clear the default No prompt with Ctrl+u, type y, then press Enter to trash the selected fixture file.",
        "sequence": "D<C-u>y<Enter>"
      }
    ],
    "cursor": [
      1,
      2
    ],
    "language": "text"
  },
  {
    "group": "NvimTree File Operations",
    "id": "tree-edit-workflow",
    "title": "Create, edit, and save a file",
    "eyebrow": "NvimTree File Operations",
    "summary": "Create or open through NvimTree, then reuse normal editing commands and Ctrl+s to save.",
    "detail": "Press Enter on a file in the focused tree, then edit in the resulting editor window. Press Esc to return to Normal mode before using NVChad's Ctrl+s save mapping.",
    "keys": [
      "Enter",
      "i",
      "Esc",
      "Ctrl+s"
    ],
    "task": "Open the selected file, enter text, return to Normal mode, and save.",
    "sequence": "<Enter>iconst<Space>ready<Space>=<Space>true;<Esc><C-s>",
    "code": [
      "src/new-file.js",
      "",
      "Open the file, insert JavaScript, and save."
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "Enter",
        "description": "Open the selected file from NvimTree in an editor window.",
        "sequence": "<Enter>"
      },
      {
        "key": "i",
        "description": "After opening an editable file, insert const ready = true; and return to Normal mode.",
        "sequence": "iconst<Space>ready<Space>=<Space>true;<Esc>",
        "code": [
          "",
          "// Opened src/new-file.js"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "javascript"
      },
      {
        "key": "Esc",
        "description": "Return to Normal mode after typing so Normal-mode save mappings are active.",
        "sequence": "<Esc>",
        "code": [
          "const ready = true;",
          "// Opened src/new-file.js"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "javascript"
      },
      {
        "key": "Ctrl+s",
        "description": "Save the edited buffer in Normal mode using NVChad's Ctrl+s mapping.",
        "sequence": "<C-s>",
        "code": [
          "const ready = true;",
          "// Opened src/new-file.js"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "javascript"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "NvimTree File Operations",
    "id": "nvimtree-file-operations-review",
    "title": "NvimTree File Operations Review",
    "eyebrow": "NvimTree File Operations",
    "summary": "Review every command introduced in NvimTree File Operations before moving to the next category.",
    "detail": "Review every command introduced in NvimTree File Operations before moving to the next category.",
    "keys": [
      "a",
      "r",
      "e",
      "c",
      "x",
      "p",
      "d",
      "D",
      "Enter",
      "i",
      "Esc",
      "Ctrl+s"
    ],
    "task": "",
    "sequence": "asrc/new-file.js<Enter>",
    "code": [
      "project/  <- root selected",
      "  src/",
      "    components/"
    ],
    "tip": "Return to any command in NvimTree File Operations that still requires conscious recall.",
    "reviewOnly": true,
    "reviewItems": [
      {
        "key": "a",
        "description": "With the project root selected, create src/new-file.js and confirm.",
        "sequence": "asrc/new-file.js<Enter>",
        "code": [
          "project/  <- root selected",
          "  src/",
          "    components/"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "r",
        "description": "Clear the prefilled filename, type new-name.ts, and confirm the rename.",
        "sequence": "r<C-u>new-name.ts<Enter>",
        "code": [
          "src/",
          "  old-name.ts  <- cursor",
          "  App.tsx"
        ],
        "cursor": [
          1,
          2
        ],
        "language": "text"
      },
      {
        "key": "e",
        "description": "Clear the prefilled basename and enter new-name; the existing extension is retained.",
        "sequence": "e<C-u>new-name<Enter>",
        "code": [
          "src/",
          "  old-name.ts  <- cursor",
          "  App.tsx"
        ],
        "cursor": [
          1,
          2
        ],
        "language": "text"
      },
      {
        "key": "c",
        "description": "Copy the selected tree item to NvimTree's clipboard; navigate to a destination before p.",
        "sequence": "c",
        "code": [
          "src/",
          "  draft.ts  <- cut",
          "archive/    <- paste"
        ],
        "cursor": [
          1,
          2
        ],
        "language": "text"
      },
      {
        "key": "x",
        "description": "Cut the selected tree item; navigate to a destination before p.",
        "sequence": "x",
        "code": [
          "src/",
          "  draft.ts  <- cut",
          "archive/    <- paste"
        ],
        "cursor": [
          1,
          2
        ],
        "language": "text"
      },
      {
        "key": "p",
        "description": "With an item already copied or cut, paste into the selected destination directory.",
        "sequence": "p",
        "code": [
          "src/",
          "  draft.ts  <- cut",
          "archive/    <- paste"
        ],
        "cursor": [
          2,
          0
        ],
        "language": "text"
      },
      {
        "key": "d",
        "description": "At the default No confirmation, clear the prompt with Ctrl+u, type y, then press Enter to permanently delete the selected fixture file.",
        "sequence": "d<C-u>y<Enter>",
        "code": [
          "src/",
          "  obsolete.ts  <- cursor",
          "  keep.ts"
        ],
        "cursor": [
          1,
          2
        ],
        "language": "text"
      },
      {
        "key": "D",
        "description": "With an installed trash command, clear the default No prompt with Ctrl+u, type y, then press Enter to trash the selected fixture file.",
        "sequence": "D<C-u>y<Enter>",
        "code": [
          "src/",
          "  obsolete.ts  <- cursor",
          "  keep.ts"
        ],
        "cursor": [
          1,
          2
        ],
        "language": "text"
      },
      {
        "key": "Enter",
        "description": "Create or open through NvimTree, then reuse normal editing commands and Ctrl+s to save.",
        "sequence": "<Enter>",
        "code": [
          "src/new-file.js",
          "",
          "Open the file, insert JavaScript, and save."
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "i",
        "description": "After opening an editable file, insert const ready = true; and return to Normal mode.",
        "sequence": "iconst<Space>ready<Space>=<Space>true;<Esc>",
        "code": [
          "",
          "// Opened src/new-file.js"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "javascript"
      },
      {
        "key": "Esc",
        "description": "Return to Normal mode after typing so Normal-mode save mappings are active.",
        "sequence": "<Esc>",
        "code": [
          "const ready = true;",
          "// Opened src/new-file.js"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "javascript"
      },
      {
        "key": "Ctrl+s",
        "description": "Save the edited buffer in Normal mode using NVChad's Ctrl+s mapping.",
        "sequence": "<C-s>",
        "code": [
          "const ready = true;",
          "// Opened src/new-file.js"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "javascript"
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
