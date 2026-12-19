import type { TocItem } from '../../components/OnThisPage'
import { learningPathsPartAToc } from './learningPaths.partA.toc'
import { learningPathsPartBToc } from './learningPaths.partB.toc'

/** "On this page" for Learning Paths: Part A then Part B (add a 'source' entry in Part B if the page has a Source section). */
export const learningPathsToc: TocItem[] = [...learningPathsPartAToc, ...learningPathsPartBToc]
