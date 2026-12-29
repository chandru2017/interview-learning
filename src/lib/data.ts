import type { IQuestion, ITopic, ITopicSectionGroup, TopicSection, QuestionPriority } from '@/types';

import { QUESTIONS } from '@/lib/questions';
import { CONCEPT } from '@/lib/concepts';

export { QUESTIONS, CONCEPT };

export const NODE_SUBTOPIC_RANGES: Record<string, [number, number] | null> = {
    introduction: [1, 5],
    internals: [6, 11],
    'async-programming': [12, 16],
    'core-modules': [17, 21],
    'streams-buffers': [22, 27],
    'module-project-setup': [28, 34],
    'express-js': [35, 45],
};

export const getNodeSubtopicIdForQuestionId = (questionId: string): string | undefined => {
    const match = /^node-js-(\d+)$/.exec(questionId);
    if (!match) {
        return undefined;
    }

    const questionNumber = Number(match[1]);
    return Object.entries(NODE_SUBTOPIC_RANGES).find(([, range]) => {
        return range !== null && questionNumber >= range[0] && questionNumber <= range[1];
    })?.[0];
};

const PRIORITY_ORDER: Record<QuestionPriority, number> = {
    'very high': -1,
    high: 0,
    medium: 1,
    low: 2,
};

export const sortQuestionsByPriority = (questions: IQuestion[]): IQuestion[] => {
    return [...questions].sort((a, b) => {
        const priorityA = a.priority || 'low';
        const priorityB = b.priority || 'low';
        return (PRIORITY_ORDER[priorityA] ?? 2) - (PRIORITY_ORDER[priorityB] ?? 2);
    });
};

const PRIORITY_SORT_TOPIC_IDS = new Set(['javascript', 'react', 'nextjs']);

export const getTopicQuestionsInDisplayOrder = (topicId: string): IQuestion[] => {
    const questions = getQuestionsByTopic(topicId);
    return PRIORITY_SORT_TOPIC_IDS.has(topicId) ? sortQuestionsByPriority(questions) : questions;
};

export const TOPICS: ITopic[] = [
    {
        id: 'about-experience',
        name: 'About Experience',
        section: 'ABOUT',
        icon: 'BookOpen',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'hr',
        name: 'HR',
        section: 'ABOUT',
        icon: 'BookOpen',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'html-css-ui',
        name: 'HTML / CSS / UI',
        section: 'CORE',
        icon: 'Palette',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'javascript',
        name: 'JavaScript',
        section: 'CORE',
        icon: 'Zap',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'typescript',
        name: 'TypeScript',
        section: 'CORE',
        icon: 'FileCode',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'react',
        name: 'React',
        section: 'FRAMEWORKS',
        icon: 'Atom',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'nextjs',
        name: 'Next.js',
        section: 'FRAMEWORKS',
        icon: 'Layers',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'react-query',
        name: 'TanStack Query',
        section: 'TANSTACk',
        icon: 'ShipWheel',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'tanstack-table',
        name: 'TanStack Table',
        section: 'TANSTACk',
        icon: 'ShipWheel',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'browser-web-api',
        name: 'Browser & Web APIs',
        section: 'WEB PLATFORM',
        icon: 'Globe',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'frontend-performance',
        name: 'Frontend Performance',
        section: 'QUALITY',
        icon: 'Gauge',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'accessibility',
        name: 'Accessibility',
        section: 'QUALITY',
        icon: 'Accessibility',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'seo',
        name: 'SEO',
        section: 'QUALITY',
        icon: 'Search',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'frontend-architecture',
        name: 'Frontend Architecture',
        section: 'ARCHITECTURE',
        icon: 'Network',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'security',
        name: 'Security',
        section: 'ARCHITECTURE',
        icon: 'Shield',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'git-cicd',
        name: 'Git & CI/CD',
        section: 'ENGINEERING',
        icon: 'GitBranch',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'leadership',
        name: 'Leadership',
        section: 'ENGINEERING',
        icon: 'Users',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'coding-task',
        name: 'Common Coding',
        section: 'CODING',
        icon: 'Code',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'array-task',
        name: 'Arrays / Two Pointers',
        section: 'CODING',
        icon: 'Code',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'react-task',
        name: 'React',
        section: 'CODING',
        icon: 'Code',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'top-30',
        name: 'Top 30 Questions',
        section: 'FINAL REVISION',
        icon: 'Star',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'srm-info-tech',
        name: 'SRM InfoTech',
        section: 'COMPANY SPECIFIC',
        icon: 'Info',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'one-india',
        name: 'One India',
        section: 'COMPANY SPECIFIC',
        icon: 'Info',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'redux',
        name: 'Redux',
        section: 'CONCEPT',
        icon: 'Info',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'zustand',
        name: 'Zustand',
        section: 'CONCEPT',
        icon: 'Info',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'tanstack-query',
        name: 'TanStack Query',
        section: 'CONCEPT',
        icon: 'Info',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'rest-api',
        name: 'REST API Integration',
        section: 'CONCEPT',
        icon: 'Info',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'graph-ql',
        name: 'GraphQl',
        section: 'CONCEPT',
        icon: 'Info',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'testing',
        name: 'Testing',
        section: 'CONCEPT',
        icon: 'Info',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'nodejs',
        name: 'Node.js',
        section: 'CONCEPT',
        icon: 'Info',
        questionCount: 0,
        completedCount: 0,
        subtopics: [
            { id: 'introduction', name: 'Node.js Introduction', icon: 'BookOpenText' },
            { id: 'internals', name: 'Node.js Internals', icon: 'Cpu' },
            { id: 'async-programming', name: 'Asynchronous programming', icon: 'Zap' },
            { id: 'core-modules', name: 'Node.js Core Modules', icon: 'Boxes' },
            { id: 'streams-buffers', name: 'Streams and Buffers', icon: 'Waves' },
            { id: 'module-project-setup', name: 'Modules and Project Setup', icon: 'Waves' },
            { id: 'express-js', name: 'Express.js', icon: 'Waves' },
        ],
    },
    {
        id: 'vite',
        name: 'Vite',
        section: 'CONCEPT',
        icon: 'Info',
        questionCount: 0,
        completedCount: 0,
    },
    {
        id: 'screening',
        name: 'Screening',
        section: 'SCREENING',
        icon: 'Info',
        questionCount: 0,
        completedCount: 0,
    },
];

const SECTION_ORDER: TopicSection[] = [
    'ABOUT',
    'CORE',
    'FRAMEWORKS',
    'TANSTACk',
    'WEB PLATFORM',
    'QUALITY',
    'ARCHITECTURE',
    'ENGINEERING',
    'CODING',
    'FINAL REVISION',
    'COMPANY SPECIFIC',
    'CONCEPT',
    'SCREENING',
];

export const getTopicById = (topicId: string): ITopic | undefined => {
    return TOPICS.find((topic) => topic.id === topicId);
};

export const getQuestionsByTopic = (topicId: string): IQuestion[] => {
    return QUESTIONS.filter((question) => question.topicId === topicId);
};

export const getQuestionById = (topicId: string, questionId: string): IQuestion | undefined => {
    return QUESTIONS.find((question) => question.topicId === topicId && question.id === questionId);
};

export const getConceptById = (topicId: string, questionId: string): IQuestion | undefined => {
    return CONCEPT.find((concept) => concept.topicId === topicId && concept.id === questionId);
};

export const getAdjacentQuestionIds = (
    topicId: string,
    questionId: string,
): { previousId: string | null; nextId: string | null } => {
    const questions = getTopicQuestionsInDisplayOrder(topicId);
    const index = questions.findIndex((question) => question.id === questionId);

    if (index === -1) {
        return { previousId: null, nextId: null };
    }

    return {
        previousId: index > 0 ? questions[index - 1].id : null,
        nextId: index < questions.length - 1 ? questions[index + 1].id : null,
    };
};

export const searchQuestions = (query: string): IQuestion[] => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
        return [];
    }

    return QUESTIONS.filter((question) => {
        const topic = getTopicById(question.topicId);
        return (
            question.title.toLowerCase().includes(normalized) ||
            topic?.name.toLowerCase().includes(normalized) ||
            question.difficulty.toLowerCase().includes(normalized)
        );
    }).slice(0, 8);
};

export const getTopicSections = (): ITopicSectionGroup[] => {
    return SECTION_ORDER.map((section) => ({
        section,
        topics: TOPICS.filter((topic) => topic.section === section).map((topic) => {
            if (topic.subtopics?.length) {
                return {
                    ...topic,
                    questionCount: 0,
                    completedCount: 0,
                };
            }
            const questions = getQuestionsByTopic(topic.id);
            return {
                ...topic,
                questionCount: questions.length,
                completedCount: questions.filter((item) => item.status === 'completed').length,
            };
        }),
    })).filter((group) => group.topics.length > 0);
};

export const getTopicsWithCounts = (): ITopic[] => {
    return TOPICS.map((topic) => {
        if (topic.subtopics?.length) {
            return {
                ...topic,
                questionCount: 0,
                completedCount: 0,
            };
        }
        const questions = getQuestionsByTopic(topic.id);
        return {
            ...topic,
            questionCount: questions.length,
            completedCount: questions.filter((item) => item.status === 'completed').length,
        };
    });
};

export const getGlobalProgressFromBase = (): {
    total: number;
    completed: number;
    percent: number;
} => {
    const total = QUESTIONS.length;
    const completed = QUESTIONS.filter((question) => question.status === 'completed').length;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, percent };
};
