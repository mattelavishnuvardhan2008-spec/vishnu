export const SUBJECTS = ['ML', 'OS', 'CM', 'DV', 'CN'] as const
export type Subject = (typeof SUBJECTS)[number]

export const LANGUAGE_LABELS: Record<string, string> = {
  python: 'Python',
  r: 'R',
  c: 'C',
  cpp: 'C++',
  java: 'Java',
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  sql: 'SQL',
  bash: 'Shell',
  plaintext: 'Text',
}
