# How to Input Many Document Pages

Docs are organized modularly inside `src/app/data/docs/` so you can scale to hundreds of daily documents without cluttering one file.

## Option 1: Append to an Existing File
- Foundations (CS, Systems, Networking, Cloud, DevOps): edit `src/app/data/docs/foundations.docs.ts`
- AI & Production (AI/ML, GPU, MLOps, LLM, Monitoring): edit `src/app/data/docs/ai-production.docs.ts`

## Option 2: Create a New File Per Week or Topic (Best for Many Docs)
1. Create a new file, e.g. `src/app/data/docs/day-016-to-030.docs.ts`:

```ts
import { DailyDoc } from '../models';

export const DAY_016_TO_030_DOCS: DailyDoc[] = [
  {
    id: 'doc-day-16-rag-pipeline',
    day: 16,
    date: 'Daily Drop #16',
    title: 'LLM: Production RAG Chunking, Embedding & vLLM Serving',
    category: 'llm', // 'cs' | 'systems' | 'networking' | 'cloud' | 'devops' | 'aiml' | 'gpu' | 'mlops' | 'llm' | 'monitoring'
    categoryLabel: 'LLM',
    level: 'Intermediate',
    readTime: '8 min read',
    summary: 'Short overview of the document.',
    tags: ['LLM', 'RAG', 'vLLM'],
    sections: [
      {
        id: 'sec-1',
        heading: '1. Architecture',
        body: 'Section explanation text...',
        bullets: ['Key point 1', 'Key point 2'],
      },
      {
        id: 'sec-2',
        heading: '2. Implementation',
        body: 'Commands or config...',
        codeTitle: 'run.sh',
        codeSnippet: `vllm serve ...`,
      },
    ],
  },
];
```

2. Import and spread it in `src/app/data/docs/index.ts`:

```ts
import { DAY_016_TO_030_DOCS } from './day-016-to-030.docs';

const ALL_DOCS: DailyDoc[] = [
  ...DAY_016_TO_030_DOCS,
  ...AI_PRODUCTION_DOCS,
  ...FOUNDATIONS_DOCS,
];
```

The Docs page automatically sorts newest `day` first, paginates (`5` docs per page with `← Prev Page` / `Next Page →`), and renders every `sections` item section-by-section.
