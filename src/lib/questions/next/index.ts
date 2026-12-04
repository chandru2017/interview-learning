import type { IQuestion } from '@/types';

import { nextQuestionsSet1 } from './next-questions-set-1';
import { nextQuestionsSet2 } from './next-questions-set-2';
import { nextQuestionsSet3 } from './next-questions-set-3';
import { nextQuestionsSet4 } from './next-questions-set-4';
import { nextQuestionsSet5 } from './next-questions-set-5';
import { nextQuestionsSet6 } from './next-questions-set-6';
import { nextQuestionsSet7 } from './next-questions-set-7';

export const nextQuestions: IQuestion[] = [
    ...nextQuestionsSet1,
    ...nextQuestionsSet2,
    ...nextQuestionsSet3,
    ...nextQuestionsSet4,
    ...nextQuestionsSet5,
    ...nextQuestionsSet6,
    ...nextQuestionsSet7,
];
