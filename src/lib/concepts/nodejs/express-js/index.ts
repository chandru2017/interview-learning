import type { IQuestion } from '@/types';
import { expressJSConceptSet1 } from './express-js-concept-set-1';
import { expressJSConceptSet2 } from './express-js-concept-set-2';
import { expressJSConceptSet3 } from './express-js-concept-set-3';

export const expressJsConcept: IQuestion[] = [
    ...expressJSConceptSet1,
    ...expressJSConceptSet2,
    ...expressJSConceptSet3,
];
