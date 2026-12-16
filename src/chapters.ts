const chapters = ['inicio', 'projetos', 'comparar', 'solucoes', 'processo', 'contato']

export function chapterNumber(id: string) {
  return chapters.indexOf(id === 'duvidas' ? 'processo' : id) + 1
}

export function readProgress(offset: number, end: number) {
  return Math.min(1, Math.max(0, offset / Math.max(1, end)))
}
