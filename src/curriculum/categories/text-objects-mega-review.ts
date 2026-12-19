import type { Lesson } from "../schema";

const lessons = [
  {
    "group": "Text Objects - Mega Review",
    "id": "text-objects-mega-review",
    "title": "Text Objects Mega Review",
    "eyebrow": "Text Objects - Mega Review",
    "summary": "Mix brackets, quotes, words, and paragraphs until operator plus object feels like one phrase.",
    "detail": "Start each command again on the seeded word. di{ keeps the braces, ca\" removes the inner double quotes too, ciw changes the whole word, and dap takes the paragraph with its adjacent separator.",
    "keys": [
      "di{",
      "ca\"",
      "ciw",
      "dap"
    ],
    "task": "Practice each bracket, quote, word, and paragraph operation on a fresh fixture.",
    "sequence": "di{",
    "code": [
      "/* Keep the introduction. */",
      "",
      "setup({ theme: '\"legacy\"' });",
      "/* Keep this paragraph line. */",
      "",
      "/* Keep the closing paragraph. */"
    ],
    "tip": "Each operation resets the fixture. The cursor starts inside a quoted word, inside braces, within the middle paragraph.",
    "drills": [
      {
        "goal": "Practice each bracket, quote, word, and paragraph operation on a fresh fixture. · repetition 1 of 3",
        "code": [
          "/* Keep the introduction. */",
          "",
          "setup({ theme: '\"legacy\"' });",
          "/* Keep this paragraph line. */",
          "",
          "/* Keep the closing paragraph. */"
        ]
      },
      {
        "goal": "Practice each bracket, quote, word, and paragraph operation on a fresh fixture. · repetition 2 of 3",
        "code": [
          "/* Keep the heading. */",
          "",
          "setup({ theme: '\"outdated\"' });",
          "/* Preserve this second line. */",
          "",
          "/* Keep the footer. */"
        ]
      },
      {
        "goal": "Practice each bracket, quote, word, and paragraph operation on a fresh fixture. · repetition 3 of 3",
        "code": [
          "/* Keep the first paragraph. */",
          "",
          "setup({ theme: '\"temporary\"' });",
          "/* Retain this paragraph line. */",
          "",
          "/* Keep the final paragraph. */"
        ]
      }
    ],
    "commonMistake": "Keep the order operator → inside/around → object. For example: d + i + w.",
    "challenge": {
      "instruction": "Practice each bracket, quote, word, and paragraph operation on a fresh fixture.",
      "replacement": "updated",
      "cursor": [
        2,
        19
      ],
      "hints": [
        "Begin with di{.",
        "Read the command as operator, inside/around, then object.",
        "Enter “updated” before returning to Normal mode."
      ],
      "success": "The buffer now contains “updated” in the intended location."
    },
    "reviewOnly": true,
    "reviewItems": [
      {
        "key": "di{",
        "description": "Delete the contents between the curly braces while preserving the braces.",
        "sequence": "di{"
      },
      {
        "key": "ca\"",
        "description": "Change the inner double-quoted text including its double quotes. Type updated and press Esc.",
        "sequence": "ca\"updated<Esc>"
      },
      {
        "key": "ciw",
        "description": "Change the whole word under the cursor. Type updated and press Esc.",
        "sequence": "ciwupdated<Esc>"
      },
      {
        "key": "dap",
        "description": "Delete the paragraph containing the cursor and its adjacent separator.",
        "sequence": "dap"
      }
    ]
  }
] satisfies readonly Lesson[];

export default lessons;
