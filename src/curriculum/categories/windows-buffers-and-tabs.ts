import type { Lesson } from "../schema";

const lessons = [
  {
    "group": "Windows, Buffers & Tabs",
    "id": "workspace-model",
    "title": "Buffers, windows, and tab pages",
    "eyebrow": "Windows, Buffers & Tabs",
    "summary": "A buffer holds text, a window views a buffer, and a tab page owns a window layout.",
    "detail": "Run :ls then Enter to list buffers and their numbers. Run :tabs then Enter to list native tab pages and their windows. These numbers identify different things.",
    "keys": [
      ":ls",
      ":tabs"
    ],
    "task": "Inspect the buffers and tab pages in the current session.",
    "sequence": ":ls<Enter>:tabs<Enter>",
    "code": [
      "buffer 1: init.lua",
      "buffer 2: mappings.lua",
      "tab 1: two windows"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": ":ls",
        "description": "List buffers and their numbers. Use a buffer number with :buffer, for example :buffer 2 followed by Enter.",
        "sequence": ":ls<Enter>"
      },
      {
        "key": ":tabs",
        "description": "List native tab pages and their windows. Use the tab page number before gt to jump directly to that tab.",
        "sequence": ":tabs<Enter>"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "Windows, Buffers & Tabs",
    "id": "open-splits",
    "title": "Open horizontal and vertical splits",
    "eyebrow": "Windows, Buffers & Tabs",
    "summary": "Ctrl+w s splits horizontally and Ctrl+w v splits vertically.",
    "detail": "In Normal mode, press Ctrl+w, then s or v. Both shortcuts open a second view of the current buffer. To open a different file in the new window, type :split path or :vsplit path and press Enter.",
    "keys": [
      "Ctrl+w s",
      "Ctrl+w v"
    ],
    "task": "Create one horizontal split and one vertical split.",
    "sequence": "<C-w>s<C-w>v",
    "code": [
      "const settings = { theme: 'onedark' };",
      "// Split this buffer into multiple views.",
      "console.log(settings);"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "Ctrl+w s",
        "description": "Split into upper and lower windows that show the same buffer.",
        "sequence": "<C-w>s"
      },
      {
        "key": "Ctrl+w v",
        "description": "Split into side-by-side windows that show the same buffer.",
        "sequence": "<C-w>v"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "javascript"
  },
  {
    "group": "Windows, Buffers & Tabs",
    "id": "splits",
    "title": "Navigate splits",
    "eyebrow": "Windows, Buffers & Tabs",
    "summary": "NVChad maps Ctrl+h/j/k/l to move between editor windows.",
    "detail": "Start in Normal mode with a split in the direction you want to move. In plain Vim or Neovim, press Ctrl+w followed by h, j, k, or l.",
    "keys": [
      "Ctrl+h",
      "Ctrl+j",
      "Ctrl+k",
      "Ctrl+l"
    ],
    "task": "Move to the split on the right.",
    "sequence": "<C-l>",
    "code": [
      "left window: init.lua",
      "right window: mappings.lua",
      "Ctrl+h / Ctrl+l: switch window"
    ],
    "tip": "This is an NVChad default mapping over native Ctrl+w window navigation.",
    "reviewItems": [
      {
        "key": "Ctrl+h",
        "description": "Move to the split on the left with the NvChad mapping.",
        "sequence": "<C-h>"
      },
      {
        "key": "Ctrl+j",
        "description": "Move to the split below with the NvChad mapping.",
        "sequence": "<C-j>"
      },
      {
        "key": "Ctrl+k",
        "description": "Move to the split above with the NvChad mapping.",
        "sequence": "<C-k>"
      },
      {
        "key": "Ctrl+l",
        "description": "Move to the split on the right with the NvChad mapping.",
        "sequence": "<C-l>"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "Windows, Buffers & Tabs",
    "id": "resize-splits",
    "title": "Resize and equalize splits",
    "eyebrow": "Windows, Buffers & Tabs",
    "summary": "In Normal mode, Ctrl+w = equalizes splits. Use Ctrl+w + or - for height and Ctrl+w > or < for width.",
    "detail": "Focus the split to resize. Press Ctrl+w before each adjustment key. An optional count goes before Ctrl+w. For example, press 3, then Ctrl+w, then + to grow the split by up to three rows.",
    "keys": [
      "Ctrl+w =",
      "Ctrl+w +",
      "Ctrl+w -",
      "Ctrl+w <",
      "Ctrl+w >"
    ],
    "task": "Equalize all visible splits.",
    "sequence": "<C-w>=",
    "code": [
      "left window | right window",
      "------------+-------------",
      "balanced layout"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "Ctrl+w =",
        "description": "Equalize the split sizes.",
        "sequence": "<C-w>="
      },
      {
        "key": "Ctrl+w +",
        "description": "Increase the focused window's height. An optional count sets the number of rows.",
        "sequence": "<C-w>+"
      },
      {
        "key": "Ctrl+w -",
        "description": "Decrease the focused window's height. An optional count sets the number of rows.",
        "sequence": "<C-w>-"
      },
      {
        "key": "Ctrl+w <",
        "description": "Decrease the focused window's width. An optional count sets the number of columns.",
        "sequence": "<C-w><"
      },
      {
        "key": "Ctrl+w >",
        "description": "Increase the focused window's width. An optional count sets the number of columns.",
        "sequence": "<C-w>>"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "Windows, Buffers & Tabs",
    "id": "close-splits",
    "title": "Close windows safely",
    "eyebrow": "Windows, Buffers & Tabs",
    "summary": "Ctrl+w c closes the current window while Ctrl+w o keeps only the current window.",
    "detail": "Use these shortcuts in Normal mode when multiple windows are open; Ctrl+w c cannot close the last window. Because Neovim enables 'hidden' by default, closing a window hides an unsaved buffer in memory rather than discarding it, and Neovim warns if you quit before saving.",
    "keys": [
      "Ctrl+w c",
      "Ctrl+w o"
    ],
    "task": "Close the current split.",
    "sequence": "<C-w>c",
    "code": [
      "window 1",
      "window 2 <- close",
      "window 3"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "Ctrl+w c",
        "description": "Close the focused window.",
        "sequence": "<C-w>c"
      },
      {
        "key": "Ctrl+w o",
        "description": "Keep the focused window and close other windows in this tab page.",
        "sequence": "<C-w>o"
      }
    ],
    "cursor": [
      1,
      0
    ],
    "language": "text"
  },
  {
    "group": "Windows, Buffers & Tabs",
    "id": "buffers",
    "title": "Manage tabufline buffers",
    "eyebrow": "Windows, Buffers & Tabs",
    "summary": "When NVChad's tabufline is enabled, it exposes open buffers without turning them into native tab pages.",
    "detail": "In Normal mode with NvChad's tabufline enabled, Space b creates a buffer, Tab goes to the next buffer, Shift+Tab goes to the previous buffer, and Space x closes the current buffer.",
    "keys": [
      "Space b",
      "Tab",
      "Shift+Tab",
      "Space x"
    ],
    "task": "Create a buffer, visit the next buffer, then close it.",
    "sequence": "<Space>b<Tab><Space>x",
    "code": [
      "init.lua  mappings.lua  plugins.lua",
      "",
      "-- buffers inside the current tab page"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "Space b",
        "description": "Create a new buffer with the tabufline mapping.",
        "sequence": "<Space>b"
      },
      {
        "key": "Tab",
        "description": "Go to the next buffer with the tabufline mapping.",
        "sequence": "<Tab>"
      },
      {
        "key": "Shift+Tab",
        "description": "Go to the previous buffer with the tabufline mapping.",
        "sequence": "<S-Tab>"
      },
      {
        "key": "Space x",
        "description": "Close the current buffer with the tabufline mapping.",
        "sequence": "<Space>x"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "Windows, Buffers & Tabs",
    "id": "tab-pages",
    "title": "Work with native tab pages",
    "eyebrow": "Windows, Buffers & Tabs",
    "summary": "In Normal mode, gt goes to the next native tab page and gT goes to the previous one. Both wrap at the ends.",
    "detail": "To jump directly to a numbered tab page, type its number before gt. For example, 3gt jumps to tab page 3. Before gT, the number instead tells Vim how many tab pages to move back. For example, 2gT moves back two tabs. Use :tabs followed by Enter to see the tab numbers.",
    "keys": [
      ":tabnew",
      "gt",
      "gT",
      ":tabclose"
    ],
    "task": "Run :tabnew and press Enter. Press gt for the next tab and gT to go back. Run :tabclose and press Enter.",
    "sequence": ":tabnew<Enter>gtgT:tabclose<Enter>",
    "code": [
      "tab 1: editor + tests",
      "tab 2: git review",
      "-- each tab owns its window layout"
    ],
    "tip": "Run :tabnew followed by Enter to open a tab after the current one. Run :tabclose followed by Enter to close the current tab page when more than one is open.",
    "reviewItems": [
      {
        "key": ":tabnew",
        "description": "Open an empty tab page after the current one. Press Enter to run it.",
        "sequence": ":tabnew<Enter>"
      },
      {
        "key": "gt",
        "description": "Go to the next tab page. Put the tab number first to jump directly, for example 3gt for tab page 3.",
        "sequence": "gt"
      },
      {
        "key": "gT",
        "description": "Go to the previous tab page. Put a count first to go back that many tabs, for example 2gT.",
        "sequence": "gT"
      },
      {
        "key": ":tabclose",
        "description": "Close the current tab page when more than one is open. Press Enter to run it.",
        "sequence": ":tabclose<Enter>"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "Windows, Buffers & Tabs",
    "id": "windows-buffers-tabs-review",
    "title": "Windows, Buffers & Tabs Review",
    "eyebrow": "Windows, Buffers & Tabs",
    "summary": "Review every command introduced in Windows, Buffers & Tabs before moving to the next category.",
    "detail": "Review every command introduced in Windows, Buffers & Tabs before moving to the next category.",
    "keys": [
      ":ls",
      ":tabs",
      "Ctrl+w s",
      "Ctrl+w v",
      "Ctrl+h",
      "Ctrl+j",
      "Ctrl+k",
      "Ctrl+l",
      "Ctrl+w =",
      "Ctrl+w +",
      "Ctrl+w -",
      "Ctrl+w <",
      "Ctrl+w >",
      "Ctrl+w c",
      "Ctrl+w o",
      "Space b",
      "Tab",
      "Shift+Tab",
      "Space x",
      ":tabnew",
      "gt",
      "gT",
      ":tabclose"
    ],
    "task": "",
    "sequence": ":ls<Enter>:tabs<Enter>",
    "code": [
      "buffer 1: init.lua",
      "buffer 2: mappings.lua",
      "tab 1: two windows"
    ],
    "tip": "Return to any command in Windows, Buffers & Tabs that still requires conscious recall.",
    "reviewOnly": true,
    "reviewItems": [
      {
        "key": ":ls",
        "description": "List buffers and their numbers. Use a buffer number with :buffer, for example :buffer 2 followed by Enter.",
        "sequence": ":ls<Enter>",
        "code": [
          "buffer 1: init.lua",
          "buffer 2: mappings.lua",
          "tab 1: two windows"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": ":tabs",
        "description": "List native tab pages and their windows. Use the tab page number before gt to jump directly to that tab.",
        "sequence": ":tabs<Enter>",
        "code": [
          "buffer 1: init.lua",
          "buffer 2: mappings.lua",
          "tab 1: two windows"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Ctrl+w s",
        "description": "Split into upper and lower windows that show the same buffer.",
        "sequence": "<C-w>s",
        "code": [
          "const settings = { theme: 'onedark' };",
          "// Split this buffer into multiple views.",
          "console.log(settings);"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "javascript"
      },
      {
        "key": "Ctrl+w v",
        "description": "Split into side-by-side windows that show the same buffer.",
        "sequence": "<C-w>v",
        "code": [
          "const settings = { theme: 'onedark' };",
          "// Split this buffer into multiple views.",
          "console.log(settings);"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "javascript"
      },
      {
        "key": "Ctrl+h",
        "description": "Move to the split on the left with the NvChad mapping.",
        "sequence": "<C-h>",
        "code": [
          "left window: init.lua",
          "right window: mappings.lua",
          "Ctrl+h / Ctrl+l: switch window"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Ctrl+j",
        "description": "Move to the split below with the NvChad mapping.",
        "sequence": "<C-j>",
        "code": [
          "left window: init.lua",
          "right window: mappings.lua",
          "Ctrl+h / Ctrl+l: switch window"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Ctrl+k",
        "description": "Move to the split above with the NvChad mapping.",
        "sequence": "<C-k>",
        "code": [
          "left window: init.lua",
          "right window: mappings.lua",
          "Ctrl+h / Ctrl+l: switch window"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Ctrl+l",
        "description": "Move to the split on the right with the NvChad mapping.",
        "sequence": "<C-l>",
        "code": [
          "left window: init.lua",
          "right window: mappings.lua",
          "Ctrl+h / Ctrl+l: switch window"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Ctrl+w =",
        "description": "Equalize the split sizes.",
        "sequence": "<C-w>=",
        "code": [
          "left window | right window",
          "------------+-------------",
          "balanced layout"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Ctrl+w +",
        "description": "Increase the focused window's height. An optional count sets the number of rows.",
        "sequence": "<C-w>+",
        "code": [
          "left window | right window",
          "------------+-------------",
          "balanced layout"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Ctrl+w -",
        "description": "Decrease the focused window's height. An optional count sets the number of rows.",
        "sequence": "<C-w>-",
        "code": [
          "left window | right window",
          "------------+-------------",
          "balanced layout"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Ctrl+w <",
        "description": "Decrease the focused window's width. An optional count sets the number of columns.",
        "sequence": "<C-w><",
        "code": [
          "left window | right window",
          "------------+-------------",
          "balanced layout"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Ctrl+w >",
        "description": "Increase the focused window's width. An optional count sets the number of columns.",
        "sequence": "<C-w>>",
        "code": [
          "left window | right window",
          "------------+-------------",
          "balanced layout"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Ctrl+w c",
        "description": "Close the focused window.",
        "sequence": "<C-w>c",
        "code": [
          "window 1",
          "window 2 <- close",
          "window 3"
        ],
        "cursor": [
          1,
          0
        ],
        "language": "text"
      },
      {
        "key": "Ctrl+w o",
        "description": "Keep the focused window and close other windows in this tab page.",
        "sequence": "<C-w>o",
        "code": [
          "window 1",
          "window 2 <- close",
          "window 3"
        ],
        "cursor": [
          1,
          0
        ],
        "language": "text"
      },
      {
        "key": "Space b",
        "description": "Create a new buffer with the tabufline mapping.",
        "sequence": "<Space>b",
        "code": [
          "init.lua  mappings.lua  plugins.lua",
          "",
          "-- buffers inside the current tab page"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Tab",
        "description": "Go to the next buffer with the tabufline mapping.",
        "sequence": "<Tab>",
        "code": [
          "init.lua  mappings.lua  plugins.lua",
          "",
          "-- buffers inside the current tab page"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Shift+Tab",
        "description": "Go to the previous buffer with the tabufline mapping.",
        "sequence": "<S-Tab>",
        "code": [
          "init.lua  mappings.lua  plugins.lua",
          "",
          "-- buffers inside the current tab page"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Space x",
        "description": "Close the current buffer with the tabufline mapping.",
        "sequence": "<Space>x",
        "code": [
          "init.lua  mappings.lua  plugins.lua",
          "",
          "-- buffers inside the current tab page"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": ":tabnew",
        "description": "Open an empty tab page after the current one. Press Enter to run it.",
        "sequence": ":tabnew<Enter>",
        "code": [
          "tab 1: editor + tests",
          "tab 2: git review",
          "-- each tab owns its window layout"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "gt",
        "description": "Go to the next tab page. Put the tab number first to jump directly, for example 3gt for tab page 3.",
        "sequence": "gt",
        "code": [
          "tab 1: editor + tests",
          "tab 2: git review",
          "-- each tab owns its window layout"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "gT",
        "description": "Go to the previous tab page. Put a count first to go back that many tabs, for example 2gT.",
        "sequence": "gT",
        "code": [
          "tab 1: editor + tests",
          "tab 2: git review",
          "-- each tab owns its window layout"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": ":tabclose",
        "description": "Close the current tab page when more than one is open. Press Enter to run it.",
        "sequence": ":tabclose<Enter>",
        "code": [
          "tab 1: editor + tests",
          "tab 2: git review",
          "-- each tab owns its window layout"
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
