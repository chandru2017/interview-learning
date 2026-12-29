import type { IQuestion } from '@/types';
import { nodeModuleProjectSetupConceptSet1 } from './module-project-setup-set-1';
import { nodeModuleProjectSetupConceptSet2 } from './module-project-setup-set-2';

export const nodejsModuleProjectSetupConcept: IQuestion[] = [
    ...nodeModuleProjectSetupConceptSet1,
    ...nodeModuleProjectSetupConceptSet2,
];
