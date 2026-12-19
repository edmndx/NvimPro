import type { Lesson } from "../schema";

const lessons = [
  {
    "group": "Sessions & Project Navigation",
    "id": "working-directory",
    "title": "Inspect and change the working directory",
    "eyebrow": "Sessions & Project Navigation",
    "summary": ":pwd shows the effective directory, including a local override. Type :cd path and press Enter to set the global directory.",
    "detail": ":pwd shows the effective directory, including a local override. Type :cd path and press Enter to set the global directory.",
    "keys": [
      ":pwd",
      ":cd path"
    ],
    "task": "Show the current working directory.",
    "sequence": ":pwd<Enter>",
    "code": [
      "/projects/nvchad-app",
      "src/",
      "tests/"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": ":pwd",
        "description": "Print the effective working directory for the current window.",
        "sequence": ":pwd<Enter>"
      },
      {
        "key": ":cd path",
        "description": "Change Neovim's global working directory to path.",
        "sequence": ":cd src<Enter>"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "Sessions & Project Navigation",
    "id": "scoped-directories",
    "title": "Scope directories to a window or tab",
    "eyebrow": "Sessions & Project Navigation",
    "summary": ":lcd path sets the directory for this window. :tcd path sets it for this tab and takes effect in the current window. Other windows with their own :lcd keep it.",
    "detail": ":lcd path sets the directory for this window. :tcd path sets it for this tab and takes effect in the current window. Other windows with their own :lcd keep it.",
    "keys": [
      ":lcd path",
      ":tcd path"
    ],
    "task": "Set a tab-local working directory.",
    "sequence": ":tcd src<Enter>",
    "code": [
      "tab 1 cwd: /projects/app/src",
      "tab 2 cwd: /projects/app",
      "-- scoped navigation"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": ":lcd path",
        "description": "Set a working directory local to the current window only.",
        "sequence": ":lcd src<Enter>"
      },
      {
        "key": ":tcd path",
        "description": "Set a working directory for the current tab page (leaving windows with their own :lcd untouched).",
        "sequence": ":tcd src<Enter>"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "Sessions & Project Navigation",
    "id": "save-session",
    "title": "Save and restore a session",
    "eyebrow": "Sessions & Project Navigation",
    "summary": ":mksession! saves buffers and layout according to sessionoptions, overwriting the session file; :source restores it. Save edited files separately: a session is not a backup of unsaved text.",
    "detail": ":mksession! saves buffers and layout according to sessionoptions, overwriting the session file; :source restores it. Save edited files separately: a session is not a backup of unsaved text.",
    "keys": [
      ":mksession! Session.vim",
      ":source Session.vim"
    ],
    "task": "Save the current session layout.",
    "sequence": ":mksession! Session.vim<Enter>",
    "code": [
      "Session.vim",
      "  buffers",
      "  windows and tab pages"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": ":mksession! Session.vim",
        "description": "Write or overwrite Session.vim with open buffers, splits, and tab layout per sessionoptions.",
        "sequence": ":mksession! Session.vim<Enter>"
      },
      {
        "key": ":source Session.vim",
        "description": "Execute Session.vim to restore the saved buffers and workspace layout.",
        "sequence": ":source Session.vim<Enter>"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "Sessions & Project Navigation",
    "id": "argument-list",
    "title": "Navigate an argument list",
    "eyebrow": "Sessions & Project Navigation",
    "summary": ":args shows the argument list. :argadd path inserts after the current entry without opening it. Use :next or :previous when an entry exists in that direction.",
    "detail": ":args shows the argument list. :argadd path inserts after the current entry without opening it. Use :next or :previous when an entry exists in that direction.",
    "keys": [
      ":args",
      ":argadd path",
      ":next",
      ":previous"
    ],
    "task": "Inspect the argument list and visit its next file.",
    "sequence": ":args<Enter>:next<Enter>",
    "code": [
      "[App.tsx] lessons.ts Trainer.tsx",
      "-- argument list",
      ""
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": ":args",
        "description": "Show the argument list, with brackets around the active entry.",
        "sequence": ":args<Enter>"
      },
      {
        "key": ":argadd path",
        "description": "Insert path into the argument list right after the current entry without switching buffers.",
        "sequence": ":argadd src<Enter>"
      },
      {
        "key": ":next",
        "description": "Edit the next file in the argument list.",
        "sequence": ":next<Enter>"
      },
      {
        "key": ":previous",
        "description": "Edit the previous file in the argument list.",
        "sequence": ":previous<Enter>"
      }
    ],
    "cursor": [
      0,
      1
    ],
    "language": "text"
  },
  {
    "group": "Sessions & Project Navigation",
    "id": "alternate-file",
    "title": "Jump to the alternate file",
    "eyebrow": "Sessions & Project Navigation",
    "summary": "Ctrl+^ switches to the current window's alternate buffer. A count selects a buffer number shown by :ls, so 3 followed by Ctrl+^ selects buffer 3.",
    "detail": "Ctrl+^ switches to the current window's alternate buffer. A count selects a buffer number shown by :ls, so 3 followed by Ctrl+^ selects buffer 3.",
    "keys": [
      "Ctrl+^"
    ],
    "task": "Jump to the alternate file.",
    "sequence": "<C-^>",
    "cursor": [
      0,
      0
    ],
    "code": [
      "current: App.tsx",
      "alternate: App.test.tsx",
      "-- fast two-file loop"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "Ctrl+^",
        "description": "Ctrl+^ switches to the current window's alternate buffer. A count selects a buffer number shown by :ls, so 3 followed by Ctrl+^ selects buffer 3.",
        "sequence": "<C-^>"
      }
    ],
    "language": "text"
  },
  {
    "group": "Sessions & Project Navigation",
    "id": "resume-project",
    "title": "Resume recent project work",
    "eyebrow": "Sessions & Project Navigation",
    "summary": "In Normal mode, press Space f o to open Telescope's recent-file picker, select a file, then press Enter. Use :cd path and Enter to set the project root.",
    "detail": "This composes Telescope history with working-directory ownership from this category.",
    "keys": [
      "Space fo",
      ":cd path"
    ],
    "task": "Open the recent-file picker and reopen its selected file.",
    "sequence": "<Space>fo<Enter>",
    "code": [
      "> Old Files",
      "  project/src/App.tsx",
      "  project/src/lessons.ts"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "Space fo",
        "description": "Open Telescope's recent-file (oldfiles) picker from Normal mode.",
        "sequence": "<Space>fo"
      },
      {
        "key": ":cd path",
        "description": "Set Neovim's global working directory to the reopened project root.",
        "sequence": ":cd src<Enter>"
      }
    ],
    "cursor": [
      1,
      2
    ],
    "language": "text"
  },
  {
    "group": "Sessions & Project Navigation",
    "id": "sessions-project-navigation-review",
    "title": "Sessions & Project Navigation Review",
    "eyebrow": "Sessions & Project Navigation",
    "summary": "Review every command introduced in Sessions & Project Navigation before moving to the next category.",
    "detail": "Review every command introduced in Sessions & Project Navigation before moving to the next category.",
    "keys": [
      ":pwd",
      ":cd path",
      ":lcd path",
      ":tcd path",
      ":mksession! Session.vim",
      ":source Session.vim",
      ":args",
      ":argadd path",
      ":next",
      ":previous",
      "Ctrl+^",
      "Space fo"
    ],
    "task": "",
    "sequence": ":pwd<Enter>",
    "code": [
      "/projects/nvchad-app",
      "src/",
      "tests/"
    ],
    "tip": "Return to any command in Sessions & Project Navigation that still requires conscious recall.",
    "reviewOnly": true,
    "reviewItems": [
      {
        "key": ":pwd",
        "description": ":pwd shows the effective directory, including a local override. Type :cd path and press Enter to set the global directory.",
        "sequence": ":pwd<Enter>",
        "code": [
          "/projects/nvchad-app",
          "src/",
          "tests/"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": ":cd path",
        "description": ":pwd shows the effective directory, including a local override. Type :cd path and press Enter to set the global directory.",
        "sequence": ":cd src<Enter>",
        "code": [
          "/projects/nvchad-app",
          "src/",
          "tests/"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": ":lcd path",
        "description": ":lcd path sets the directory for this window. :tcd path sets it for this tab and takes effect in the current window. Other windows with their own :lcd keep it.",
        "sequence": ":lcd src<Enter>",
        "code": [
          "tab 1 cwd: /projects/app/src",
          "tab 2 cwd: /projects/app",
          "-- scoped navigation"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": ":tcd path",
        "description": ":lcd path sets the directory for this window. :tcd path sets it for this tab and takes effect in the current window. Other windows with their own :lcd keep it.",
        "sequence": ":tcd src<Enter>",
        "code": [
          "tab 1 cwd: /projects/app/src",
          "tab 2 cwd: /projects/app",
          "-- scoped navigation"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": ":mksession! Session.vim",
        "description": ":mksession! saves buffers and layout according to sessionoptions, overwriting the session file; :source restores it. Save edited files separately: a session is not a backup of unsaved text.",
        "sequence": ":mksession! Session.vim<Enter>",
        "code": [
          "Session.vim",
          "  buffers",
          "  windows and tab pages"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": ":source Session.vim",
        "description": ":mksession! saves buffers and layout according to sessionoptions, overwriting the session file; :source restores it. Save edited files separately: a session is not a backup of unsaved text.",
        "sequence": ":source Session.vim<Enter>",
        "code": [
          "Session.vim",
          "  buffers",
          "  windows and tab pages"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": ":args",
        "description": ":args shows the argument list. :argadd path inserts after the current entry without opening it. Use :next or :previous when an entry exists in that direction.",
        "sequence": ":args<Enter>",
        "code": [
          "[App.tsx] lessons.ts Trainer.tsx",
          "-- argument list",
          ""
        ],
        "cursor": [
          0,
          1
        ],
        "language": "text"
      },
      {
        "key": ":argadd path",
        "description": ":args shows the argument list. :argadd path inserts after the current entry without opening it. Use :next or :previous when an entry exists in that direction.",
        "sequence": ":argadd src<Enter>",
        "code": [
          "[App.tsx] lessons.ts Trainer.tsx",
          "-- argument list",
          ""
        ],
        "cursor": [
          0,
          1
        ],
        "language": "text"
      },
      {
        "key": ":next",
        "description": ":args shows the argument list. :argadd path inserts after the current entry without opening it. Use :next or :previous when an entry exists in that direction.",
        "sequence": ":next<Enter>",
        "code": [
          "[App.tsx] lessons.ts Trainer.tsx",
          "-- argument list",
          ""
        ],
        "cursor": [
          0,
          1
        ],
        "language": "text"
      },
      {
        "key": ":previous",
        "description": ":args shows the argument list. :argadd path inserts after the current entry without opening it. Use :next or :previous when an entry exists in that direction.",
        "sequence": ":previous<Enter>",
        "code": [
          "[App.tsx] lessons.ts Trainer.tsx",
          "-- argument list",
          ""
        ],
        "cursor": [
          0,
          1
        ],
        "language": "text"
      },
      {
        "key": "Ctrl+^",
        "description": "Ctrl+^ switches to the current window's alternate buffer. A count selects a buffer number shown by :ls, so 3 followed by Ctrl+^ selects buffer 3.",
        "sequence": "<C-^>",
        "code": [
          "current: App.tsx",
          "alternate: App.test.tsx",
          "-- fast two-file loop"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Space fo",
        "description": "In Normal mode, press Space f o to open Telescope's recent-file picker, select a file, then press Enter. Use :cd path and Enter to set the project root.",
        "sequence": "<Space>fo",
        "code": [
          "> Old Files",
          "  project/src/App.tsx",
          "  project/src/lessons.ts"
        ],
        "cursor": [
          1,
          2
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
