import type { IQuestion } from '@/types';
import { reduxConcept } from './redux';
import { zustandConcept } from './zustand';
import { tanstackQueryConcept } from './tanstack-query';
import { restApiIntegrationConcept } from './rest-api-integration';
import { graphQlConcept } from './graphQl';
import { testingConcept } from './testing';
import { nodejs } from './nodejs';

export const CONCEPT: IQuestion[] = [
    ...reduxConcept,
    ...zustandConcept,
    ...tanstackQueryConcept,
    ...restApiIntegrationConcept,
    ...graphQlConcept,
    ...testingConcept,
    ...nodejs,
];
