import type { IQuestion } from '@/types';

import { createQuestion } from '@/lib/questions/create-question';
import viTestImg from '../../../../public/concept/testing/vitest-img.jpg';

export const viTestConceptSet1: IQuestion[] = [
    createQuestion({
        id: 'vitest-1',
        topicId: 'testing',
        title: 'Explain Vitest?',
        difficulty: 'Intermediate',
        status: 'in-progress',
        priority: 'medium',
        simpleExplanation: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Simple-ah sollanumna.**',
                    },
                    {
                        type: 'paragraph',
                        text: 'Namma React application-la oru function irukku. Athu correct result return pannutha illaya nu manually check pannama, Vitest use panni automatic-ah check pannalam.',
                    },
                ],
            },
        ],
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**What – Vitest na enna?**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '**Vitest is a JavaScript/TypeScript Testing Framework.**',
                            'Namma application code correct-ah work agutha nu automated tests write panni verify panna Vitest use pannuvom.',
                        ],
                    },
                    {
                        type: 'heading',
                        text: 'Simple-ah sollanumna:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Namma React application-la oru function irukku. Athu correct result return pannutha illaya nu manually check pannama, Vitest use panni automatic-ah check pannalam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Example:**',
                    },
                    {
                        type: 'code',
                        text: `const add = (a: number, b: number) => a + b;`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Ithu correct-ah work agutha nu Vitest test write pannalam.**',
                    },
                    {
                        type: 'code',
                        text: `import { expect, test } from "vitest";

                            test("adds two numbers", () => {
                            expect(add(2, 3)).toBe(5);
                            });`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Test pass agum because 2 + 3 = 5.',
                    },
                ],
            },
        ],
        why: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Why – Vitest ethukku use panrom?**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Real-world application-la thousands of lines code irukkum.',
                            'Namma oru component-la changes pannumbothu, already working functionality break agiducha nu check panna testing use pannuvom.',
                        ],
                    },
                    {
                        type: 'heading',
                        text: 'Vitest use pannurathala:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Automated testing perform pannalam.',
                            'Bugs early-ah identify pannalam.',
                            'Code changes regression issues create pannutha nu verify pannalam.',
                            'JavaScript and TypeScript code test pannalam.',
                            'React components test pannalam.',
                            'Test execution fast-ah irukkum.',
                            'CI/CD pipeline-la tests automatically execute pannalam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Regression Testing:** New code changes pannumbothu existing functionality accidentally break agiducha nu check pannurathu.',
                    },
                ],
            },
        ],
        how: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**How – Eppadi work aaguthu?**',
                    },
                    {
                        type: 'image',
                        url: viTestImg,
                        loading: 'eager',
                    },
                    {
                        type: 'paragraph',
                        text: '**Vitest testing flow:**',
                    },
                    {
                        type: 'code',
                        text: `Test File
                            ↓
                        Vitest Test Runner
                            ↓
                        Execute Test
                            ↓
                        Check Expected Result
                            ↓
                        PASS / FAIL`,
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Important Vitest Functions',
                            toolA: 'Function',
                            toolB: 'Purpose',
                            comparison: [
                                {
                                    toolA: 'test()',
                                    toolB: 'Test case define panna',
                                },
                                {
                                    toolA: 'it()',
                                    toolB: 'Test case define panna; test-oda alias',
                                },
                                {
                                    toolA: 'expect',
                                    toolB: 'Actual result verify panna',
                                },
                                {
                                    toolA: 'toBe()',
                                    toolB: 'Exact value compare panna',
                                },
                                {
                                    toolA: 'toEqual()',
                                    toolB: 'Objects / arrays compare panna',
                                },
                                {
                                    toolA: 'describe()',
                                    toolB: 'Related test cases group panna',
                                },
                                {
                                    toolA: 'beforeEach()',
                                    toolB: 'Each test-ku munadi setup execute panna',
                                },
                                {
                                    toolA: 'vi.fn()',
                                    toolB: 'Mock function create panna',
                                },
                                {
                                    toolA: 'vi.spyOn()',
                                    toolB: 'Existing function calls observe / mock panna',
                                },
                            ],
                        },
                    },
                ],
            },
        ],
        simpleExample: [
            {
                label: '1',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Step 1: Install packages**',
                    },
                    {
                        type: 'code',
                        text: `npm install zustand`,
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Step 2: Create Store**',
                    },
                    {
                        type: 'paragraph',
                        text: `src/store/counterStore.ts`,
                    },
                    {
                        type: 'code',
                        text: `import { create } from "zustand";

                            type CounterStore = {
                            count: number;
                            increment: () => void;
                            decrement: () => void;
                            };

                            export const useCounterStore = create<CounterStore>(
                            (set) => ({
                                count: 0,

                                increment: () =>
                                set((state) => ({
                                    count: state.count + 1,
                                })),

                                decrement: () =>
                                set((state) => ({
                                    count: state.count - 1,
                                })),
                            })
                        );`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Explanation:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`create()` → Store create pannum.',
                            '`count` → Store state.',
                            '`increment, decrement` → Store actions.',
                            '`set()` → State update pannum.',
                            '`state.count` → Current state value.',
                        ],
                    },
                ],
            },
            {
                label: '3',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Step 3: Use Store in Component**',
                    },
                    {
                        type: 'code',
                        text: `import { useCounterStore } from "./counterStore";

                            const Counter = () => {
                            const count = useCounterStore(
                                (state) => state.count
                            );

                            const increment = useCounterStore(
                                (state) => state.increment
                            );

                            return (
                                <>
                                <h2>{count}</h2>

                                <button onClick={increment}>
                                    Increment
                                </button>
                                </>
                            );
                        };`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Important:** `useCounterStore()` selector use pannumbodhu component subscribe aagum. Selected state change aana component re-render aagum.',
                    },
                ],
            },
        ],
        interviewAnswer1: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Zustand is a lightweight state management library for React.',
                            'It allows us to create a centralized store using the create function.',
                            'We can manage state and actions inside the store and access them directly from React components using selectors. Zustand requires less boilerplate and does not need a Provider in its default setup.',
                            'I would use Zustand for simple to medium shared application state.',
                        ],
                    },
                ],
            },
        ],
        thanglishExplanation: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Zustand is a lightweight state management library for React.',
                            'Idha use panni centralized store create pannalam. create() use panni state and actions define pannuvom.',
                            'React components-la selectors use panni state access pannalam.',
                            'Redux Toolkit compare pannumbodhu Zustand-la boilerplate code kammiya irukkum and default setup-la Provider thevai illa.',
                            'Simple to medium shared application state manage panna Zustand useful-ah irukkum.',
                        ],
                    },
                ],
            },
        ],
    }),
];
