import { CalculatorIdea, DepartureProblem, Glossary, IdeaChapter, ProblemChapter, BuiltChapter, SFACContext } from './slides/Context'
import { Cover } from './slides/Cover'
import { DataSources } from './slides/DataSources'
import { Findings } from './slides/Findings'
import { CalculatorCase } from './slides/CalculatorCase'
import { Commitment, Links } from './slides/Outlook'
import { Workflow } from './slides/Workflow'

export const slides = [
  { number: 1, name: 'MASAR', Component: Cover },
  { number: 2, name: 'The problem', Component: ProblemChapter },
  { number: 3, name: 'Why departure routes matter', Component: DepartureProblem },
  { number: '3A', name: 'MASAR and SFAC', Component: SFACContext },
  { number: 4, name: 'The terms we need', Component: Glossary },
  { number: '4A', name: 'The data behind MASAR', Component: DataSources },
  { number: 5, name: 'The idea', Component: IdeaChapter },
  { number: 6, name: 'A what-if calculator for departure routes', Component: CalculatorIdea },
  { number: 7, name: 'How the calculator works', Component: Workflow },
  { number: 8, name: 'What we built', Component: BuiltChapter },
  { number: 9, name: 'The calculator today', Component: CalculatorCase },
  { number: 10, name: 'What the calculator taught us', Component: Findings },
  { number: 17, name: 'Explore the project', Component: Links },
  { number: 18, name: 'SANS Commitment to Sustainability', Component: Commitment },
]
