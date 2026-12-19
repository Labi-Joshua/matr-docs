/** The block of `assets.data.ts` that defines one section, so the second tab shows the data behind the preview. */
export function sectionData(dataSource: string, id: string) {
  const at = dataSource.indexOf(`id: '${id}'`)
  if (at < 0) return dataSource
  const start = dataSource.lastIndexOf('\n  {\n', at) + 1
  const end = dataSource.indexOf('\n  },\n', at) + '\n  },'.length
  return dataSource.slice(start, end).replace(/^ {2}/gm, '')
}
