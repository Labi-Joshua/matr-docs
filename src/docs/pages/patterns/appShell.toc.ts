import type { TocItem } from '../../components/OnThisPage'
import { appShellPartAToc } from './appShell.partA.toc'
import { appShellPartBToc } from './appShell.partB.toc'

/** "On this page" for App Shell: Part A then Part B (add a 'source' entry in Part B if the page has a Source section). */
export const appShellToc: TocItem[] = [...appShellPartAToc, ...appShellPartBToc]
