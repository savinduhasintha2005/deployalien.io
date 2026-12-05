import { DailyDoc } from '../models';
import { AI_PRODUCTION_DOCS } from './ai-production.docs';
import { FOUNDATIONS_DOCS } from './foundations.docs';

/**
 * Add new daily docs to either file above—or create a new `*.docs.ts` file
 * in `src/app/data/docs/` and spread it into ALL_DOCS below.
 * Docs are automatically sorted newest Day first.
 */
const ALL_DOCS: DailyDoc[] = [...AI_PRODUCTION_DOCS, ...FOUNDATIONS_DOCS];

export const DAILY_DOCS: DailyDoc[] = ALL_DOCS.sort((a, b) => b.day - a.day);
