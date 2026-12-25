import type { IQuestion } from '@/types';
import { nodejsFundamentalConcept } from './fundamentals';
import { nodejsCoreModuleConcept } from './core-module';

export const nodejsConcept: IQuestion[] = [...nodejsFundamentalConcept, ...nodejsCoreModuleConcept];
