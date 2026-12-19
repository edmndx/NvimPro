export const specialKeyTokenPattern =
  /<(?:Esc|Enter|CR|Space|Tab|S-Tab|BS|C-[^>]+|A-[^>]+|M-[^>]+)>|./g;

export function tokenizeCommand(command: string) {
  return command.match(specialKeyTokenPattern) || [];
}
