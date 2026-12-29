import type { IQuestion } from '@/types';
import { nodeCoreModuleConceptSet1 } from './core-module-set-1';
import { nodeCoreModuleConceptSet2 } from './core-module-set-2';
import { nodeCoreModuleConceptSet3 } from './core-module-set-3';

export const nodejsCoreModuleConcept: IQuestion[] = [
    ...nodeCoreModuleConceptSet1,
    ...nodeCoreModuleConceptSet2,
    ...nodeCoreModuleConceptSet3,
];
