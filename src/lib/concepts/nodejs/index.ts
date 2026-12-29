import type { IQuestion } from '@/types';
import { nodejsFundamentalConcept } from './fundamentals';
import { nodejsCoreModuleConcept } from './core-module';
import { nodejsModuleProjectSetupConcept } from './module-project-setup';
import { expressJsConcept } from './express-js';

export const nodejsConcept: IQuestion[] = [
    ...nodejsFundamentalConcept,
    ...nodejsCoreModuleConcept,
    ...nodejsModuleProjectSetupConcept,
    ...expressJsConcept,
];
