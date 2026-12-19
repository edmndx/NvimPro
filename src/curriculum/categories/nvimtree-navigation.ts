import type { Lesson } from "../schema";

const lessons = [
  {
    "group": "NvimTree Navigation",
    "id": "file-tree",
    "title": "Toggle or focus the project tree",
    "eyebrow": "NvimTree Navigation",
    "summary": "In NVChad Normal mode, Ctrl+n toggles NvimTree. Space e focuses the tree, opening it first if needed.",
    "detail": "In NVChad Normal mode, Ctrl+n toggles NvimTree. Space e focuses the tree, opening it first if needed.",
    "keys": [
      "Ctrl+n",
      "Space e"
    ],
    "task": "Focus the project tree.",
    "sequence": "<Space>e",
    "code": [
      "lua/",
      "  chadrc.lua",
      "  mappings.lua",
      "init.lua"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "Ctrl+n",
        "description": "Toggle the NvimTree sidebar open or closed from Normal mode.",
        "sequence": "<C-n>"
      },
      {
        "key": "Space e",
        "description": "Focus the NvimTree window, opening the sidebar first if it is closed.",
        "sequence": "<Space>e"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "NvimTree Navigation",
    "id": "tree-open-nodes",
    "title": "Navigate and open tree nodes",
    "eyebrow": "NvimTree Navigation",
    "summary": "In the focused NvimTree panel, Enter or o opens the file or expands or collapses a directory. P moves to the parent node, and - changes the root to its parent directory.",
    "detail": "In the focused NvimTree panel, Enter or o opens the file or expands or collapses a directory. P moves to the parent node, and - changes the root to its parent directory.",
    "keys": [
      "Enter",
      "o",
      "P",
      "-"
    ],
    "task": "Open the selected file.",
    "sequence": "<Enter>",
    "code": [
      "src/",
      "  App.tsx  <- cursor",
      "  lessons.ts"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "Enter",
        "description": "With NvimTree focused, open the selected file or expand/collapse a directory.",
        "sequence": "<Enter>"
      },
      {
        "key": "o",
        "description": "With NvimTree focused, open the selected file or toggle a directory node (same default action as Enter).",
        "sequence": "o"
      },
      {
        "key": "P",
        "description": "With NvimTree focused, jump the cursor up to the current node's parent directory.",
        "sequence": "P"
      },
      {
        "key": "-",
        "description": "With NvimTree focused, navigate the tree root upward to its parent directory.",
        "sequence": "-"
      }
    ],
    "cursor": [
      1,
      2
    ],
    "language": "text"
  },
  {
    "group": "NvimTree Navigation",
    "id": "tree-open-layout",
    "title": "Open files into layouts",
    "eyebrow": "NvimTree Navigation",
    "summary": "With a file selected in the focused tree, Ctrl+v opens it in a vertical split, Ctrl+x in a horizontal split, Ctrl+t in a tab, and Tab previews it without leaving the tree.",
    "detail": "With a file selected in the focused tree, Ctrl+v opens it in a vertical split, Ctrl+x in a horizontal split, Ctrl+t in a tab, and Tab previews it without leaving the tree.",
    "keys": [
      "Ctrl+v",
      "Ctrl+x",
      "Ctrl+t",
      "Tab"
    ],
    "task": "Open the selected file in a vertical split.",
    "sequence": "<C-v>",
    "code": [
      "src/",
      "  App.tsx",
      "  lessons.ts  <- cursor"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "Ctrl+v",
        "description": "With NvimTree focused, open the selected file in a vertical split.",
        "sequence": "<C-v>"
      },
      {
        "key": "Ctrl+x",
        "description": "With NvimTree focused, open the selected file in a horizontal split.",
        "sequence": "<C-x>"
      },
      {
        "key": "Ctrl+t",
        "description": "With NvimTree focused, open the selected file in a new native tab page.",
        "sequence": "<C-t>"
      },
      {
        "key": "Tab",
        "description": "With NvimTree focused, preview the selected file while keeping cursor focus inside the tree.",
        "sequence": "<Tab>"
      }
    ],
    "cursor": [
      2,
      2
    ],
    "language": "text"
  },
  {
    "group": "NvimTree Navigation",
    "id": "tree-find-help",
    "title": "Filter and inspect the tree",
    "eyebrow": "NvimTree Navigation",
    "summary": "In the focused tree, press f and type a name to filter. F clears the filter, and g? shows the active NvimTree mappings.",
    "detail": "In the focused tree, press f and type a name to filter. F clears the filter, and g? shows the active NvimTree mappings.",
    "keys": [
      "f",
      "F",
      "g?"
    ],
    "task": "Show NvimTree's mapping help.",
    "sequence": "g?",
    "code": [
      "> NvimTree Help",
      "  Enter  Open",
      "  a      Create"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "f",
        "description": "With NvimTree focused, start an interactive live filter for tree nodes.",
        "sequence": "f"
      },
      {
        "key": "F",
        "description": "With NvimTree focused, clear the active live filter.",
        "sequence": "F"
      },
      {
        "key": "g?",
        "description": "With NvimTree focused, toggle the inline mapping help view.",
        "sequence": "g?"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "NvimTree Navigation",
    "id": "nvimtree-navigation-review",
    "title": "NvimTree Navigation Review",
    "eyebrow": "NvimTree Navigation",
    "summary": "Review every command introduced in NvimTree Navigation before moving to the next category.",
    "detail": "Review every command introduced in NvimTree Navigation before moving to the next category.",
    "keys": [
      "Ctrl+n",
      "Space e",
      "Enter",
      "o",
      "P",
      "-",
      "Ctrl+v",
      "Ctrl+x",
      "Ctrl+t",
      "Tab",
      "f",
      "F",
      "g?"
    ],
    "task": "",
    "sequence": "<Space>e",
    "code": [
      "lua/",
      "  chadrc.lua",
      "  mappings.lua",
      "init.lua"
    ],
    "tip": "Return to any command in NvimTree Navigation that still requires conscious recall.",
    "reviewOnly": true,
    "reviewItems": [
      {
        "key": "Ctrl+n",
        "description": "In NVChad Normal mode, Ctrl+n toggles NvimTree. Space e focuses the tree, opening it first if needed.",
        "sequence": "<C-n>",
        "code": [
          "lua/",
          "  chadrc.lua",
          "  mappings.lua",
          "init.lua"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Space e",
        "description": "In NVChad Normal mode, Ctrl+n toggles NvimTree. Space e focuses the tree, opening it first if needed.",
        "sequence": "<Space>e",
        "code": [
          "lua/",
          "  chadrc.lua",
          "  mappings.lua",
          "init.lua"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Enter",
        "description": "With NvimTree focused: In the focused NvimTree panel, Enter or o opens the file or expands or collapses a directory. P moves to the parent node, and - changes the root to its parent directory.",
        "sequence": "<Enter>",
        "code": [
          "src/",
          "  App.tsx  <- cursor",
          "  lessons.ts"
        ],
        "cursor": [
          1,
          2
        ],
        "language": "text"
      },
      {
        "key": "o",
        "description": "With NvimTree focused: In the focused NvimTree panel, Enter or o opens the file or expands or collapses a directory. P moves to the parent node, and - changes the root to its parent directory.",
        "sequence": "o",
        "code": [
          "src/",
          "  App.tsx  <- cursor",
          "  lessons.ts"
        ],
        "cursor": [
          1,
          2
        ],
        "language": "text"
      },
      {
        "key": "P",
        "description": "With NvimTree focused: In the focused NvimTree panel, Enter or o opens the file or expands or collapses a directory. P moves to the parent node, and - changes the root to its parent directory.",
        "sequence": "P",
        "code": [
          "src/",
          "  App.tsx  <- cursor",
          "  lessons.ts"
        ],
        "cursor": [
          1,
          2
        ],
        "language": "text"
      },
      {
        "key": "-",
        "description": "With NvimTree focused: In the focused NvimTree panel, Enter or o opens the file or expands or collapses a directory. P moves to the parent node, and - changes the root to its parent directory.",
        "sequence": "-",
        "code": [
          "src/",
          "  App.tsx  <- cursor",
          "  lessons.ts"
        ],
        "cursor": [
          1,
          2
        ],
        "language": "text"
      },
      {
        "key": "Ctrl+v",
        "description": "With NvimTree focused: With a file selected in the focused tree, Ctrl+v opens it in a vertical split, Ctrl+x in a horizontal split, Ctrl+t in a tab, and Tab previews it without leaving the tree.",
        "sequence": "<C-v>",
        "code": [
          "src/",
          "  App.tsx",
          "  lessons.ts  <- cursor"
        ],
        "cursor": [
          2,
          2
        ],
        "language": "text"
      },
      {
        "key": "Ctrl+x",
        "description": "With NvimTree focused: With a file selected in the focused tree, Ctrl+v opens it in a vertical split, Ctrl+x in a horizontal split, Ctrl+t in a tab, and Tab previews it without leaving the tree.",
        "sequence": "<C-x>",
        "code": [
          "src/",
          "  App.tsx",
          "  lessons.ts  <- cursor"
        ],
        "cursor": [
          2,
          2
        ],
        "language": "text"
      },
      {
        "key": "Ctrl+t",
        "description": "With NvimTree focused: With a file selected in the focused tree, Ctrl+v opens it in a vertical split, Ctrl+x in a horizontal split, Ctrl+t in a tab, and Tab previews it without leaving the tree.",
        "sequence": "<C-t>",
        "code": [
          "src/",
          "  App.tsx",
          "  lessons.ts  <- cursor"
        ],
        "cursor": [
          2,
          2
        ],
        "language": "text"
      },
      {
        "key": "Tab",
        "description": "With NvimTree focused: With a file selected in the focused tree, Ctrl+v opens it in a vertical split, Ctrl+x in a horizontal split, Ctrl+t in a tab, and Tab previews it without leaving the tree.",
        "sequence": "<Tab>",
        "code": [
          "src/",
          "  App.tsx",
          "  lessons.ts  <- cursor"
        ],
        "cursor": [
          2,
          2
        ],
        "language": "text"
      },
      {
        "key": "f",
        "description": "With NvimTree focused: In the focused tree, press f and type a name to filter. F clears the filter, and g? shows the active NvimTree mappings.",
        "sequence": "f",
        "code": [
          "> NvimTree Help",
          "  Enter  Open",
          "  a      Create"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "F",
        "description": "With NvimTree focused: In the focused tree, press f and type a name to filter. F clears the filter, and g? shows the active NvimTree mappings.",
        "sequence": "F",
        "code": [
          "> NvimTree Help",
          "  Enter  Open",
          "  a      Create"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "g?",
        "description": "With NvimTree focused: In the focused tree, press f and type a name to filter. F clears the filter, and g? shows the active NvimTree mappings.",
        "sequence": "g?",
        "code": [
          "> NvimTree Help",
          "  Enter  Open",
          "  a      Create"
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
