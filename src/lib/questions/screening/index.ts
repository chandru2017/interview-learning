import type { IQuestion } from '@/types';
import { screeningQuestionsSet1 } from './screening-questions-set-1';
import { screeningQuestionsSet2 } from './screening-questions-set-2';

export const screeningQuestions: IQuestion[] = [...screeningQuestionsSet1, ...screeningQuestionsSet2];
