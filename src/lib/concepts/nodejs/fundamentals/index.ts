import type { IQuestion } from '@/types';
import { nodeFundConceptSet1 } from './fund-concept-set-1';
import { nodeFundConceptSet2 } from './fund-concept-set-2';
import { nodeFundConceptSet3 } from './fund-concept-set-3';

export const nodeFundamentalConcept: IQuestion[] = [
    ...nodeFundConceptSet1,
    ...nodeFundConceptSet2,
    ...nodeFundConceptSet3,
];
