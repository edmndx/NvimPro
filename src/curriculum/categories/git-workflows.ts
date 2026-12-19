import type { Lesson } from "../schema";

const lessons = [
  {
    "group": "Git Workflows",
    "id": "git-plugin-setup",
    "title": "Prepare Gitsigns and LazyGit",
    "eyebrow": "Git Workflows",
    "summary": "Gitsigns ships with NVChad, but its workflow keys must be mapped; LazyGit also needs its executable and Neovim plugin.",
    "detail": "The following lessons use the suggested mappings listed on the reference board.",
    "keys": [
      ":Lazy"
    ],
    "task": "Open the plugin manager to verify both integrations.",
    "sequence": ":Lazy<Enter>",
    "code": [
      "Gitsigns: built into NVChad",
      "LazyGit: optional plugin + executable",
      "Mappings: configure in on_attach"
    ],
    "tip": "These Space h mappings and ih are suggested custom mappings, not NVChad defaults. Configure Gitsigns on_attach before using them.",
    "reviewItems": [
      {
        "key": ":Lazy",
        "description": "Gitsigns ships with NVChad, but its workflow keys must be mapped; LazyGit also needs its executable and Neovim plugin.",
        "sequence": ":Lazy<Enter>"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "Git Workflows",
    "id": "gitsigns-navigate",
    "title": "Navigate changed hunks",
    "eyebrow": "Git Workflows",
    "summary": "]c and [c move to the next and previous Git hunk in the current buffer.",
    "detail": "]c and [c move to the next and previous Git hunk in the current buffer.",
    "keys": [
      "]c",
      "[c"
    ],
    "task": "Visit the next hunk, then return to the previous hunk.",
    "sequence": "]c[c",
    "code": [
      "  unchanged",
      "+ added line",
      "~ changed line"
    ],
    "tip": "These Space h mappings and ih are suggested custom mappings, not NVChad defaults. Configure Gitsigns on_attach before using them.",
    "reviewItems": [
      {
        "key": "]c",
        "description": "Jump forward to the next Git hunk in the current buffer.",
        "sequence": "]c"
      },
      {
        "key": "[c",
        "description": "Jump backward to the previous Git hunk in the current buffer.",
        "sequence": "[c"
      }
    ],
    "cursor": [
      0,
      2
    ],
    "language": "text"
  },
  {
    "group": "Git Workflows",
    "id": "gitsigns-preview",
    "title": "Preview and select a hunk",
    "eyebrow": "Git Workflows",
    "summary": "Space h p previews the current hunk; ih selects the hunk in operator-pending or Visual mode.",
    "detail": "Space h p previews the current hunk; ih selects the hunk in operator-pending or Visual mode.",
    "keys": [
      "Space hp",
      "ih"
    ],
    "task": "Preview the hunk under the cursor.",
    "sequence": "<Space>hp",
    "code": [
      "@@ -2,1 +2,1 @@",
      "- old value",
      "+ new value"
    ],
    "tip": "These Space h mappings and ih are suggested custom mappings, not NVChad defaults. Configure Gitsigns on_attach before using them.",
    "reviewItems": [
      {
        "key": "Space hp",
        "description": "With the suggested Gitsigns mapping installed and a Git hunk available: Space h p previews the current hunk; ih selects the hunk in operator-pending or Visual mode.",
        "sequence": "<Space>hp"
      },
      {
        "key": "ih",
        "description": "With the suggested Gitsigns text-object mapping installed, select the current hunk in Visual mode.",
        "sequence": "vih"
      }
    ],
    "cursor": [
      1,
      2
    ],
    "language": "text"
  },
  {
    "group": "Git Workflows",
    "id": "gitsigns-hunk-actions",
    "title": "Stage or reset one hunk",
    "eyebrow": "Git Workflows",
    "summary": "Space h s stages the current hunk and Space h r discards the buffer's unstaged changes in that hunk by restoring the index version by default.",
    "detail": "Space h s stages the current hunk and Space h r discards the buffer's unstaged changes in that hunk by restoring the index version by default.",
    "keys": [
      "Space hs",
      "Space hr"
    ],
    "task": "Stage the current hunk.",
    "sequence": "<Space>hs",
    "code": [
      "+ staged candidate",
      "  unchanged context",
      "-- current hunk"
    ],
    "tip": "These Space h mappings and ih are suggested custom mappings, not NVChad defaults. Configure Gitsigns on_attach before using them.",
    "reviewItems": [
      {
        "key": "Space hs",
        "description": "With the suggested Gitsigns mapping, stage the Git hunk under the cursor.",
        "sequence": "<Space>hs"
      },
      {
        "key": "Space hr",
        "description": "With the suggested Gitsigns mapping, reset the current hunk's unstaged buffer changes back to the index.",
        "sequence": "<Space>hr"
      }
    ],
    "cursor": [
      0,
      2
    ],
    "language": "text"
  },
  {
    "group": "Git Workflows",
    "id": "gitsigns-buffer-actions",
    "title": "Stage or reset a buffer",
    "eyebrow": "Git Workflows",
    "summary": "Space h S stages all unstaged hunks in the current buffer. Space h R discards its unstaged changes by restoring the index version by default.",
    "detail": "Space h S stages all unstaged hunks in the current buffer. Space h R discards its unstaged changes by restoring the index version by default.",
    "keys": [
      "Space hS",
      "Space hR"
    ],
    "task": "Stage every hunk in the current buffer.",
    "sequence": "<Space>hS",
    "code": [
      "M src/App.tsx",
      "M src/lessons.ts",
      "-- current buffer only"
    ],
    "tip": "These Space h mappings and ih are suggested custom mappings, not NVChad defaults. Configure Gitsigns on_attach before using them.",
    "reviewItems": [
      {
        "key": "Space hS",
        "description": "With the suggested Gitsigns mapping, stage every unstaged hunk in the current buffer.",
        "sequence": "<Space>hS"
      },
      {
        "key": "Space hR",
        "description": "With the suggested Gitsigns mapping, discard all unstaged changes in the current buffer back to the index.",
        "sequence": "<Space>hR"
      }
    ],
    "cursor": [
      0,
      2
    ],
    "language": "text"
  },
  {
    "group": "Git Workflows",
    "id": "gitsigns-inspect",
    "title": "Inspect blame and diffs",
    "eyebrow": "Git Workflows",
    "summary": "Space h b shows blame for the current line and Space h d diffs the current buffer.",
    "detail": "Space h b shows blame for the current line and Space h d diffs the current buffer.",
    "keys": [
      "Space hb",
      "Space hd"
    ],
    "task": "Preview blame for the current line.",
    "sequence": "<Space>hb",
    "code": [
      "author  2 hours ago",
      "feat: add trainer",
      "const ready = true;"
    ],
    "tip": "These Space h mappings and ih are suggested custom mappings, not NVChad defaults. Configure Gitsigns on_attach before using them.",
    "reviewItems": [
      {
        "key": "Space hb",
        "description": "With the suggested Gitsigns mapping, show Git blame details for the current line.",
        "sequence": "<Space>hb"
      },
      {
        "key": "Space hd",
        "description": "With the suggested Gitsigns mapping, open a diff view comparing the buffer against the Git index.",
        "sequence": "<Space>hd"
      }
    ],
    "cursor": [
      2,
      0
    ],
    "language": "text"
  },
  {
    "group": "Git Workflows",
    "id": "lazygit-launch",
    "title": "Launch LazyGit",
    "eyebrow": "Git Workflows",
    "summary": "From a Git working tree, type :LazyGit and press Enter to open the optional repository-wide Git interface.",
    "detail": "From a Git working tree, type :LazyGit and press Enter to open the optional repository-wide Git interface.",
    "keys": [
      ":LazyGit"
    ],
    "task": "Launch LazyGit.",
    "sequence": ":LazyGit<Enter>",
    "code": [
      "Files | Local branches | Commits",
      "M src/lessons.ts",
      "main"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": ":LazyGit",
        "description": "From a Git working tree, type :LazyGit and press Enter to open the optional repository-wide Git interface.",
        "sequence": ":LazyGit<Enter>"
      }
    ],
    "cursor": [
      0,
      0
    ],
    "language": "text"
  },
  {
    "group": "Git Workflows",
    "id": "lazygit-stage-commit",
    "title": "Stage and commit in LazyGit",
    "eyebrow": "Git Workflows",
    "summary": "In LazyGit's Files panel, Space toggles staging for the selected file, a toggles staging for all files, and c opens the staged-changes commit prompt.",
    "detail": "Start with an unstaged file selected. Press Space to stage it, then press c, type the message, and press Enter. The commit includes everything already staged in the repository.",
    "keys": [
      "Space",
      "a",
      "c"
    ],
    "task": "Stage the selected file and commit it with the message fix trainer.",
    "sequence": "<Space>cfix<Space>trainer<Enter>",
    "code": [
      "[ ] src/lessons.ts  <- selected",
      "[ ] src/App.tsx",
      "Commit message:"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "Space",
        "description": "In LazyGit's Files panel, toggle staging for the currently selected file.",
        "sequence": "<Space>"
      },
      {
        "key": "a",
        "description": "In LazyGit's Files panel, toggle staging for all modified files at once.",
        "sequence": "a"
      },
      {
        "key": "c",
        "description": "In LazyGit's Files panel with staged changes, enter and confirm a commit message.",
        "sequence": "cfix<Space>trainer<Enter>"
      }
    ],
    "cursor": [
      0,
      4
    ],
    "language": "text"
  },
  {
    "group": "Git Workflows",
    "id": "lazygit-sync-stash",
    "title": "Sync and stash in LazyGit",
    "eyebrow": "Git Workflows",
    "summary": "p pulls, P pushes, S opens stash options, and q returns to Neovim.",
    "detail": "In the Files panel, S opens stash options. Press Escape to dismiss the menu, then q to exit LazyGit. Pull and push use the current branch's upstream and can prompt you to configure one.",
    "keys": [
      "p",
      "P",
      "S",
      "q"
    ],
    "task": "Open stash options, then return to Neovim.",
    "sequence": "S<Esc>q",
    "code": [
      "Files",
      "  M src/App.tsx  <- selected",
      "-- stash options open with S"
    ],
    "tip": "Keep your hands on the home row.",
    "reviewItems": [
      {
        "key": "p",
        "description": "In LazyGit, pull changes from the current branch's upstream remote.",
        "sequence": "p"
      },
      {
        "key": "P",
        "description": "In LazyGit, push local commits to the current branch's upstream remote.",
        "sequence": "P"
      },
      {
        "key": "S",
        "description": "In LazyGit's Files panel, open the stash options menu.",
        "sequence": "S"
      },
      {
        "key": "q",
        "description": "Quit LazyGit and return focus to the Neovim window.",
        "sequence": "q"
      }
    ],
    "cursor": [
      1,
      4
    ],
    "language": "text"
  },
  {
    "group": "Git Workflows",
    "id": "git-workflows-review",
    "title": "Git Workflows Review",
    "eyebrow": "Git Workflows",
    "summary": "Review every command introduced in Git Workflows before moving to the next category.",
    "detail": "Review every command introduced in Git Workflows before moving to the next category.",
    "keys": [
      ":Lazy",
      "]c",
      "[c",
      "Space hp",
      "ih",
      "Space hs",
      "Space hr",
      "Space hS",
      "Space hR",
      "Space hb",
      "Space hd",
      ":LazyGit",
      "Space",
      "a",
      "c",
      "p",
      "P",
      "S",
      "q"
    ],
    "task": "",
    "sequence": ":Lazy<Enter>",
    "code": [
      "Gitsigns: built into NVChad",
      "LazyGit: optional plugin + executable",
      "Mappings: configure in on_attach"
    ],
    "tip": "Return to any command in Git Workflows that still requires conscious recall.",
    "reviewOnly": true,
    "reviewItems": [
      {
        "key": ":Lazy",
        "description": "Gitsigns ships with NVChad, but its workflow keys must be mapped; LazyGit also needs its executable and Neovim plugin.",
        "sequence": ":Lazy<Enter>",
        "code": [
          "Gitsigns: built into NVChad",
          "LazyGit: optional plugin + executable",
          "Mappings: configure in on_attach"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "]c",
        "description": "]c and [c move to the next and previous Git hunk in the current buffer.",
        "sequence": "]c",
        "code": [
          "  unchanged",
          "+ added line",
          "~ changed line"
        ],
        "cursor": [
          0,
          2
        ],
        "language": "text"
      },
      {
        "key": "[c",
        "description": "]c and [c move to the next and previous Git hunk in the current buffer.",
        "sequence": "[c",
        "code": [
          "  unchanged",
          "+ added line",
          "~ changed line"
        ],
        "cursor": [
          0,
          2
        ],
        "language": "text"
      },
      {
        "key": "Space hp",
        "description": "With the suggested Gitsigns mapping installed and a Git hunk available: Space h p previews the current hunk; ih selects the hunk in operator-pending or Visual mode.",
        "sequence": "<Space>hp",
        "code": [
          "@@ -2,1 +2,1 @@",
          "- old value",
          "+ new value"
        ],
        "cursor": [
          1,
          2
        ],
        "language": "text"
      },
      {
        "key": "ih",
        "description": "With the suggested Gitsigns text-object mapping installed, select the current hunk in Visual mode.",
        "sequence": "vih",
        "code": [
          "@@ -2,1 +2,1 @@",
          "- old value",
          "+ new value"
        ],
        "cursor": [
          1,
          2
        ],
        "language": "text"
      },
      {
        "key": "Space hs",
        "description": "With the suggested Gitsigns mapping installed and a Git hunk available: Space h s stages the current hunk and Space h r discards the buffer's unstaged changes in that hunk by restoring the index version by default.",
        "sequence": "<Space>hs",
        "code": [
          "+ staged candidate",
          "  unchanged context",
          "-- current hunk"
        ],
        "cursor": [
          0,
          2
        ],
        "language": "text"
      },
      {
        "key": "Space hr",
        "description": "With the suggested Gitsigns mapping installed and a Git hunk available: Space h s stages the current hunk and Space h r discards the buffer's unstaged changes in that hunk by restoring the index version by default.",
        "sequence": "<Space>hr",
        "code": [
          "+ staged candidate",
          "  unchanged context",
          "-- current hunk"
        ],
        "cursor": [
          0,
          2
        ],
        "language": "text"
      },
      {
        "key": "Space hS",
        "description": "With the suggested Gitsigns mapping installed and a Git hunk available: Space h S stages all unstaged hunks in the current buffer. Space h R discards its unstaged changes by restoring the index version by default.",
        "sequence": "<Space>hS",
        "code": [
          "M src/App.tsx",
          "M src/lessons.ts",
          "-- current buffer only"
        ],
        "cursor": [
          0,
          2
        ],
        "language": "text"
      },
      {
        "key": "Space hR",
        "description": "With the suggested Gitsigns mapping installed and a Git hunk available: Space h S stages all unstaged hunks in the current buffer. Space h R discards its unstaged changes by restoring the index version by default.",
        "sequence": "<Space>hR",
        "code": [
          "M src/App.tsx",
          "M src/lessons.ts",
          "-- current buffer only"
        ],
        "cursor": [
          0,
          2
        ],
        "language": "text"
      },
      {
        "key": "Space hb",
        "description": "With the suggested Gitsigns mapping installed and a Git hunk available: Space h b shows blame for the current line and Space h d diffs the current buffer.",
        "sequence": "<Space>hb",
        "code": [
          "author  2 hours ago",
          "feat: add trainer",
          "const ready = true;"
        ],
        "cursor": [
          2,
          0
        ],
        "language": "text"
      },
      {
        "key": "Space hd",
        "description": "With the suggested Gitsigns mapping installed and a Git hunk available: Space h b shows blame for the current line and Space h d diffs the current buffer.",
        "sequence": "<Space>hd",
        "code": [
          "author  2 hours ago",
          "feat: add trainer",
          "const ready = true;"
        ],
        "cursor": [
          2,
          0
        ],
        "language": "text"
      },
      {
        "key": ":LazyGit",
        "description": "From a Git working tree, type :LazyGit and press Enter to open the optional repository-wide Git interface.",
        "sequence": ":LazyGit<Enter>",
        "code": [
          "Files | Local branches | Commits",
          "M src/lessons.ts",
          "main"
        ],
        "cursor": [
          0,
          0
        ],
        "language": "text"
      },
      {
        "key": "Space",
        "description": "In LazyGit's Files panel, Space toggles staging for the selected file, a toggles staging for all files, and c opens the staged-changes commit prompt.",
        "sequence": "<Space>",
        "code": [
          "[ ] src/lessons.ts  <- selected",
          "[ ] src/App.tsx",
          "Commit message:"
        ],
        "cursor": [
          0,
          4
        ],
        "language": "text"
      },
      {
        "key": "a",
        "description": "In LazyGit's Files panel, Space toggles staging for the selected file, a toggles staging for all files, and c opens the staged-changes commit prompt.",
        "sequence": "a",
        "code": [
          "[ ] src/lessons.ts  <- selected",
          "[ ] src/App.tsx",
          "Commit message:"
        ],
        "cursor": [
          0,
          4
        ],
        "language": "text"
      },
      {
        "key": "c",
        "description": "In LazyGit's Files panel with staged changes, enter and confirm a commit message.",
        "sequence": "cfix<Space>trainer<Enter>",
        "code": [
          "[ ] src/lessons.ts  <- selected",
          "[ ] src/App.tsx",
          "Commit message:"
        ],
        "cursor": [
          0,
          4
        ],
        "language": "text"
      },
      {
        "key": "p",
        "description": "p pulls, P pushes, S opens stash options, and q returns to Neovim.",
        "sequence": "p",
        "code": [
          "Files",
          "  M src/App.tsx  <- selected",
          "-- stash options open with S"
        ],
        "cursor": [
          1,
          4
        ],
        "language": "text"
      },
      {
        "key": "P",
        "description": "p pulls, P pushes, S opens stash options, and q returns to Neovim.",
        "sequence": "P",
        "code": [
          "Files",
          "  M src/App.tsx  <- selected",
          "-- stash options open with S"
        ],
        "cursor": [
          1,
          4
        ],
        "language": "text"
      },
      {
        "key": "S",
        "description": "p pulls, P pushes, S opens stash options, and q returns to Neovim.",
        "sequence": "S",
        "code": [
          "Files",
          "  M src/App.tsx  <- selected",
          "-- stash options open with S"
        ],
        "cursor": [
          1,
          4
        ],
        "language": "text"
      },
      {
        "key": "q",
        "description": "p pulls, P pushes, S opens stash options, and q returns to Neovim.",
        "sequence": "q",
        "code": [
          "Files",
          "  M src/App.tsx  <- selected",
          "-- stash options open with S"
        ],
        "cursor": [
          1,
          4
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
