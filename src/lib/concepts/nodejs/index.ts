import type { IQuestion } from '@/types';
import { nodejsFundamentalConcept } from './fundamentals';
import { nodejsCoreModuleConcept } from './core-module';
import { nodejsModuleProjectSetupConcept } from './module-project-setup';

export const nodejsConcept: IQuestion[] = [
    ...nodejsFundamentalConcept,
    ...nodejsCoreModuleConcept,
    ...nodejsModuleProjectSetupConcept,
];
