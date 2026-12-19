import type { Lesson } from "../schema";

const lessons = [
  {
    "group": "Text Objects - Bracket Pairs",
    "id": "intro-text-objects",
    "title": "Intro to Text Objects",
    "eyebrow": "Text Objects - Bracket Pairs",
    "summary": "For a bracket pair, i selects the contents and a includes the brackets.",
    "detail": "A text object takes an operator first in Normal mode, or follows an active Visual selection. From inside the braces, type di{ to delete the contents or da{ to delete the whole pair.",
    "keys": [
      "i",
      "a"
    ],
    "task": "Delete inside a bracket pair.",
    "sequence": "di{",
    "code": [
      "const options = { old: true, debug: false };",
      "setup({ theme: 'onedark' });",
      "console.log(options);"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Delete inside a bracket pair. · repetition 1 of 3",
        "code": [
          "const options = { old: true, debug: false };",
          "setup({ theme: 'onedark' });",
          "console.log(options);"
        ]
      },
      {
        "goal": "Delete inside a bracket pair. · repetition 2 of 3",
        "code": [
          "enableServers(['html', 'css', 'typescript']);",
          "const palette = { green: '#98c379' };",
          "console.log(palette);"
        ]
      },
      {
        "goal": "Delete inside a bracket pair. · repetition 3 of 3",
        "code": [
          "bindKey('close', () => closeFile());",
          "configure({ ui: { border: 'single' } });",
          "console.log(settings);"
        ]
      }
    ],
    "commonMistake": "Keep the order operator → inside/around → object. For example: d + i + w.",
    "challenge": {
      "instruction": "Delete inside a bracket pair.",
      "cursor": [
        1,
        18
      ],
      "hints": [
        "Start in Normal mode inside the curly braces.",
        "Use d followed by i and { to delete only the brace contents.",
        "Compose the command from: d, i, {."
      ],
      "alternatives": [
        "di{",
        "di}",
        "diB"
      ],
      "success": "Intro to Text Objects produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": "i",
        "description": "Delete inside braces while keeping the delimiters.",
        "sequence": "di{"
      },
      {
        "key": "a",
        "description": "Delete around braces, including the delimiters.",
        "sequence": "da{"
      }
    ]
  },
  {
    "group": "Text Objects - Bracket Pairs",
    "id": "delete-inside-brackets",
    "title": "Delete Inside Brackets",
    "eyebrow": "Text Objects - Bracket Pairs",
    "summary": "di{ deletes the contents of the surrounding curly brackets.",
    "detail": "In Neovim, {, }, and uppercase B all name the curly-brace text object, so di{, di}, and diB target the same inner block.",
    "keys": [
      "d",
      "i",
      "{"
    ],
    "task": "Practice delete inside brackets.",
    "sequence": "di{",
    "code": [
      "const options = { old: true, debug: false };",
      "setup({ theme: 'onedark' });",
      "console.log(options);"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Practice delete inside brackets. · repetition 1 of 3",
        "code": [
          "const options = { old: true, debug: false };",
          "setup({ theme: 'onedark' });",
          "console.log(options);"
        ]
      },
      {
        "goal": "Practice delete inside brackets. · repetition 2 of 3",
        "code": [
          "enableServers(['html', 'css', 'typescript']);",
          "const palette = { green: '#98c379' };",
          "console.log(palette);"
        ]
      },
      {
        "goal": "Practice delete inside brackets. · repetition 3 of 3",
        "code": [
          "bindKey('close', () => closeFile());",
          "configure({ ui: { border: 'single' } });",
          "console.log(settings);"
        ]
      }
    ],
    "commonMistake": "Keep the order operator → inside/around → object. For example: d + i + w.",
    "challenge": {
      "instruction": "Practice delete inside brackets.",
      "cursor": [
        1,
        18
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Compose the command from: d, i, {."
      ],
      "alternatives": [
        "di{",
        "di}",
        "diB"
      ],
      "success": "Delete Inside Brackets produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": "d",
        "description": "Start the delete operator and wait for a brace text object.",
        "sequence": "di{"
      },
      {
        "key": "i",
        "description": "Select inside the curly braces while keeping { and } intact.",
        "sequence": "di{"
      },
      {
        "key": "{",
        "description": "Target the surrounding curly-brace pair with di{.",
        "sequence": "di{"
      }
    ]
  },
  {
    "group": "Text Objects - Bracket Pairs",
    "id": "delete-around-brackets",
    "title": "Delete Around Brackets",
    "eyebrow": "Text Objects - Bracket Pairs",
    "summary": "da{ deletes the bracket contents and the curly brackets themselves.",
    "detail": "Use da{ (or da} / daB) from anywhere inside the braces—or on either brace—to remove the entire braced block including its delimiters.",
    "keys": [
      "d",
      "a",
      "{"
    ],
    "task": "Practice delete around brackets.",
    "sequence": "da{",
    "code": [
      "const options = { old: true, debug: false };",
      "setup({ theme: 'onedark' });",
      "console.log(options);"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Practice delete around brackets. · repetition 1 of 3",
        "code": [
          "const options = { old: true, debug: false };",
          "setup({ theme: 'onedark' });",
          "console.log(options);"
        ]
      },
      {
        "goal": "Practice delete around brackets. · repetition 2 of 3",
        "code": [
          "enableServers(['html', 'css', 'typescript']);",
          "const palette = { green: '#98c379' };",
          "console.log(palette);"
        ]
      },
      {
        "goal": "Practice delete around brackets. · repetition 3 of 3",
        "code": [
          "bindKey('close', () => closeFile());",
          "configure({ ui: { border: 'single' } });",
          "console.log(settings);"
        ]
      }
    ],
    "commonMistake": "Keep the order operator → inside/around → object. For example: d + i + w.",
    "challenge": {
      "instruction": "Practice delete around brackets.",
      "cursor": [
        1,
        18
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Compose the command from: d, a, {."
      ],
      "alternatives": [
        "da{",
        "da}",
        "daB"
      ],
      "success": "Delete Around Brackets produced the requested buffer and cursor state."
    },
    "reviewItems": [
      {
        "key": "d",
        "description": "Start the delete operator and wait for a brace text object.",
        "sequence": "da{"
      },
      {
        "key": "a",
        "description": "Select around the braces so { and } are removed too.",
        "sequence": "da{"
      },
      {
        "key": "{",
        "description": "Delete the complete curly-brace block with da{.",
        "sequence": "da{"
      }
    ]
  },
  {
    "group": "Text Objects - Bracket Pairs",
    "id": "change-inside-brackets",
    "title": "Change Inside Brackets",
    "eyebrow": "Text Objects - Bracket Pairs",
    "summary": "ci{ clears bracket contents and enters Insert mode while preserving the pair.",
    "detail": "ci{ clears bracket contents and enters Insert mode while preserving the pair.",
    "keys": [
      "c",
      "i",
      "{"
    ],
    "task": "Change inside curly brackets, then escape.",
    "sequence": "ci{theme: 'onedark'<Esc>",
    "code": [
      "const options = { old: true, debug: false };",
      "setup({ theme: 'onedark' });",
      "console.log(options);"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Change inside curly brackets, then escape. · repetition 1 of 3",
        "code": [
          "const options = { old: true, debug: false };",
          "setup({ theme: 'onedark' });",
          "console.log(options);"
        ]
      },
      {
        "goal": "Change inside curly brackets, then escape. · repetition 2 of 3",
        "code": [
          "enableServers(['html', 'css', 'typescript']);",
          "const palette = { green: '#98c379' };",
          "console.log(palette);"
        ]
      },
      {
        "goal": "Change inside curly brackets, then escape. · repetition 3 of 3",
        "code": [
          "bindKey('close', () => closeFile());",
          "configure({ ui: { border: 'single' } });",
          "console.log(settings);"
        ]
      }
    ],
    "commonMistake": "Keep the order operator → inside/around → object. For example: d + i + w.",
    "challenge": {
      "instruction": "Change inside curly brackets, then escape. Enter “theme: 'onedark'” where text is requested.",
      "replacement": "theme: 'onedark'",
      "cursor": [
        1,
        18
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Enter “theme: 'onedark'” before returning to Normal mode."
      ],
      "alternatives": [
        "ci{theme: 'onedark'<Esc>",
        "ci}theme: 'onedark'<Esc>",
        "ciBtheme: 'onedark'<Esc>"
      ],
      "success": "The buffer now contains “theme: 'onedark'” in the intended location."
    },
    "reviewItems": [
      {
        "key": "c",
        "description": "Start the change operator to clear the target and enter Insert mode.",
        "sequence": "ci{theme: 'onedark'<Esc>"
      },
      {
        "key": "i",
        "description": "Preserve { and } while replacing everything between them.",
        "sequence": "ci{theme: 'onedark'<Esc>"
      },
      {
        "key": "{",
        "description": "Replace the curly-brace contents with theme: 'onedark' and press Esc.",
        "sequence": "ci{theme: 'onedark'<Esc>"
      }
    ]
  },
  {
    "group": "Text Objects - Bracket Pairs",
    "id": "change-around-brackets",
    "title": "Change Around Brackets",
    "eyebrow": "Text Objects - Bracket Pairs",
    "summary": "ca{ replaces the contents and surrounding curly brackets.",
    "detail": "ca{ replaces the contents and surrounding curly brackets.",
    "keys": [
      "c",
      "a",
      "{"
    ],
    "task": "Change around curly brackets, then escape.",
    "sequence": "ca{{ enabled: true }<Esc>",
    "code": [
      "const options = { old: true, debug: false };",
      "setup({ theme: 'onedark' });",
      "console.log(options);"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Change around curly brackets, then escape. · repetition 1 of 3",
        "code": [
          "const options = { old: true, debug: false };",
          "setup({ theme: 'onedark' });",
          "console.log(options);"
        ]
      },
      {
        "goal": "Change around curly brackets, then escape. · repetition 2 of 3",
        "code": [
          "enableServers(['html', 'css', 'typescript']);",
          "const palette = { green: '#98c379' };",
          "console.log(palette);"
        ]
      },
      {
        "goal": "Change around curly brackets, then escape. · repetition 3 of 3",
        "code": [
          "bindKey('close', () => closeFile());",
          "configure({ ui: { border: 'single' } });",
          "console.log(settings);"
        ]
      }
    ],
    "commonMistake": "Keep the order operator → inside/around → object. For example: d + i + w.",
    "challenge": {
      "instruction": "Change around curly brackets, then escape. Enter “{ enabled: true }” where text is requested.",
      "replacement": "{ enabled: true }",
      "cursor": [
        1,
        18
      ],
      "hints": [
        "Start in Normal mode at the displayed cursor.",
        "Follow the task, including any motion, target character, or replacement text.",
        "Enter “{ enabled: true }” before returning to Normal mode."
      ],
      "alternatives": [
        "ca{{ enabled: true }<Esc>",
        "ca}{ enabled: true }<Esc>",
        "caB{ enabled: true }<Esc>"
      ],
      "success": "The buffer now contains “{ enabled: true }” in the intended location."
    },
    "reviewItems": [
      {
        "key": "c",
        "description": "Start the change operator to replace the braced block and enter Insert mode.",
        "sequence": "ca{{ enabled: true }<Esc>"
      },
      {
        "key": "a",
        "description": "Include both { and } in the replaced region.",
        "sequence": "ca{{ enabled: true }<Esc>"
      },
      {
        "key": "{",
        "description": "Replace the entire curly-brace expression with { enabled: true } and press Esc.",
        "sequence": "ca{{ enabled: true }<Esc>"
      }
    ]
  },
  {
    "group": "Text Objects - Bracket Pairs",
    "id": "brackets-review",
    "title": "Brackets Review",
    "eyebrow": "Text Objects - Bracket Pairs",
    "summary": "Review delete and change with inside and around bracket objects.",
    "detail": "Review delete and change with inside and around bracket objects.",
    "keys": [
      "di{",
      "da{",
      "ci{",
      "ca{"
    ],
    "task": "Practice each listed operation separately from a fresh copy of the fixture.",
    "sequence": "di{",
    "code": [
      "const options = { old: true, debug: false };",
      "setup({ theme: 'onedark' });",
      "console.log(options);"
    ],
    "tip": "These are native Vim motions and work inside NVChad.",
    "drills": [
      {
        "goal": "Practice each listed operation separately from a fresh copy of the fixture. · repetition 1 of 3",
        "code": [
          "const options = { old: true, debug: false };",
          "setup({ theme: 'onedark' });",
          "console.log(options);"
        ]
      },
      {
        "goal": "Practice each listed operation separately from a fresh copy of the fixture. · repetition 2 of 3",
        "code": [
          "enableServers(['html', 'css', 'typescript']);",
          "const palette = { green: '#98c379' };",
          "console.log(palette);"
        ]
      },
      {
        "goal": "Practice each listed operation separately from a fresh copy of the fixture. · repetition 3 of 3",
        "code": [
          "bindKey('close', () => closeFile());",
          "configure({ ui: { border: 'single' } });",
          "console.log(settings);"
        ]
      }
    ],
    "commonMistake": "Keep the order operator → inside/around → object. For example: d + i + w.",
    "challenge": {
      "instruction": "Practice each listed operation separately from a fresh copy of the fixture.",
      "cursor": [
        1,
        18
      ],
      "hints": [
        "Begin with di{.",
        "Read the command as operator, inside/around, then object.",
        "Compose the command from: di{, da{, ci{, ca{."
      ],
      "success": "Brackets Review produced the requested buffer and cursor state."
    },
    "reviewOnly": true,
    "reviewItems": [
      {
        "key": "di{",
        "description": "Delete the indicated object.",
        "sequence": "di{"
      },
      {
        "key": "da{",
        "description": "Delete the indicated object.",
        "sequence": "da{"
      },
      {
        "key": "ci{",
        "description": "Change the indicated object to updated.",
        "sequence": "ci{updated<Esc>"
      },
      {
        "key": "ca{",
        "description": "Change the indicated object to updated.",
        "sequence": "ca{updated<Esc>"
      }
    ]
  }
] satisfies readonly Lesson[];

export default lessons;
