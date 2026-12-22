import type { IQuestion } from '@/types';

import { aboutExperienceQuestions } from './about-experience';
import { htmlCssUiQuestions } from './html-css-ui';
import { javascriptQuestions } from './javascript';
import { typescriptQuestions } from './typescript';
import { reactQuestions } from './react';
import { nextQuestions } from './next';
import { browserWebApisQuestions } from './browser-web-api';
import { frontendPerformanceQuestions } from './frontend-performance';
import { accessibilityQuestions } from './accessibility';
import { seoQuestions } from './seo';
import { frontendArchitectureQuestions } from './frontend-architecture';
import { securityQuestions } from './security';
import { gitCiCdQuestions } from './git-cicd';
import { leadershipQuestions } from './leadership';
import { codingTaskQuestions } from './coding-tasks';
import { top30Questions } from './top-30';
import { srmInfoTechQuestions } from './srm-info-tech';
import { tanStackQueryQuestions } from './tanstack/tanstack-query';
import { oneIndiaQuestions } from './one-data';
import { hrQuestions } from './hr';
import { CONCEPT } from '../concepts';
import { screeningQuestions } from './screening';

export const QUESTIONS: IQuestion[] = [
    ...aboutExperienceQuestions,
    ...hrQuestions,
    ...htmlCssUiQuestions,
    ...javascriptQuestions,
    ...typescriptQuestions,
    ...reactQuestions,
    ...nextQuestions,
    ...browserWebApisQuestions,
    ...frontendPerformanceQuestions,
    ...accessibilityQuestions,
    ...seoQuestions,
    ...frontendArchitectureQuestions,
    ...securityQuestions,
    ...gitCiCdQuestions,
    ...leadershipQuestions,
    ...codingTaskQuestions,
    ...top30Questions,
    ...srmInfoTechQuestions,
    ...tanStackQueryQuestions,
    ...oneIndiaQuestions,
    ...CONCEPT,
    ...screeningQuestions,
];

export {
    aboutExperienceQuestions,
    hrQuestions,
    htmlCssUiQuestions,
    javascriptQuestions,
    typescriptQuestions,
    reactQuestions,
    nextQuestions,
    browserWebApisQuestions,
    frontendPerformanceQuestions,
    accessibilityQuestions,
    seoQuestions,
    frontendArchitectureQuestions,
    securityQuestions,
    gitCiCdQuestions,
    leadershipQuestions,
    codingTaskQuestions,
    top30Questions,
    srmInfoTechQuestions,
    tanStackQueryQuestions,
    oneIndiaQuestions,
    CONCEPT,
    screeningQuestions,
};
