import type { IQuestion } from '@/types';

import { createQuestion } from '@/lib/questions/create-question';
import EventLoopExecutionOrderImg from '@/public/concept/nodejs/event-execution-order.png';

export const nodeFundConceptSet4: IQuestion[] = [
    createQuestion({
        id: 'node-js-16',
        topicId: 'nodejs',
        title: 'Asynchronous: Event Loop Execution Order in Node.js',
        difficulty: 'Advanced',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Event Loop Execution Order என்பது Node.js-la synchronous code, `process.nextTick()`, Promise callbacks, timers and other asynchronous callbacks endha order-la execute aagum nu define pannura scheduling behavior.',
                            'Simple-ah sollanumna, different types of callbacks irundha, Node.js avangalai appropriate order-la execute pannum.',
                        ],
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
                        text: 'Idha understand pannurathoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Asynchronous code execution order understand panna.',
                            'Promise and callback behavior predict panna.',
                            '`setTimeout()` and `setImmediate()` difference understand panna.',
                            'Debugging easy-ah panna.',
                            'Interview-la output-based questions answer panna.',
                        ],
                    },
                ],
            },
        ],
        how: [
            {
                label: '1',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**How – Eppadi work aaguthu?**',
                    },
                    {
                        type: 'paragraph',
                        text: 'Node.js execution order indha diagram-la paarpom.',
                    },
                    {
                        type: 'image',
                        url: EventLoopExecutionOrderImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'General execution order:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Synchronous code.',
                            '`process.nextTick()` callbacks.',
                            'Promise Microtasks (`.then()`, `.catch()`, `.finally()` and async continuations).',
                            'Event Loop phase callbacks (Timers → Pending Callbacks → Poll → Check → Close), based on their respective scheduling rules.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Important: Idhu top-level CommonJS execution-ku useful general model. Actual Node.js scheduling phase-by-phase nadakkum; oru callback execution mudinja piragum microtask queues drain aagalam. ESM module execution-la top-level ordering different-ah irukkalam.',
                    },
                ],
            },
        ],
        interviewAnswer: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'In Node.js, synchronous code executes first.',
                            'After that, the process.nextTick() queue is processed, followed by Promise microtasks.',
                            'Then the Event Loop continues through its phases, such as timers, poll, and check. Understanding this order helps us predict asynchronous code execution.',
                        ],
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
                            'Node.js-la first synchronous code execute aagum.',
                            'Adhukku piragu process.nextTick() callbacks execute aagum. Next Promise Microtasks execute aagum.',
                            'Adhukku appuram Event Loop different phases-la callbacks process pannum. Indha execution order understand pannina asynchronous code eppadi work aaguthu nu easily predict pannalam.',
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
                        type: 'paragraph',
                        text: 'Oru office priority system example eduthuppom. Different types of work irukku:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'First current work complete pannanum.',
                            'Next urgent work handle pannanum.',
                            'Adhukku piragu Promise-related pending work.',
                            'Finally scheduled tasks process pannanum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Same madhiri Node.js-la synchronous code first execute aagum. Adhukku piragu `process.nextTick()` and Promise microtasks process aagum. Event Loop phases-la scheduled callbacks handle aagum.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Important scheduling mapping:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`console.log()` – Synchronous',
                            '`process.nextTick()` – Next Tick Queue',
                            '`Promise.then()` – Promise Microtask Queue',
                            '`setTimeout()` – Timers phase',
                            '`setImmediate()` – Check phase',
                        ],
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
                        text: 'Example 1 – Common Interview Question',
                    },
                    {
                        type: 'code',
                        text: `console.log("Start");

        setTimeout(() => {
        console.log("Timeout");
        }, 0);

        Promise.resolve().then(() => {
        console.log("Promise");
        });

        process.nextTick(() => {
        console.log("Next Tick");
        });

        console.log("End");`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output in CommonJS:',
                    },
                    {
                        type: 'code',
                        text: `Start
        End
        Next Tick
        Promise
        Timeout`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Explanation:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Start synchronous-ah execute aagum.',
                            '`setTimeout` timer callback schedule aagum.',
                            'Promise callback microtask queue-la pogum.',
                            '`process.nextTick()` callback next tick queue-la pogum.',
                            'End execute aagum.',
                            'Next Tick callback execute aagum.',
                            'Promise callback execute aagum.',
                            'Timer callback later execute aagum.',
                        ],
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Example 2 – setTimeout vs setImmediate',
                    },
                    {
                        type: 'code',
                        text: `const fs = require("node:fs");

        fs.readFile("sample.txt", () => {
        setTimeout(() => {
            console.log("Timeout");
        }, 0);

        setImmediate(() => {
            console.log("Immediate");
        });
        });`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `Immediate
        Timeout`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Inga file I/O callback-kulla irukkom. `setImmediate()` check phase-la execute aagum; timer callback next timers phase-la execute aagum. Important interview point: top-level-la `setTimeout(fn, 0)` and `setImmediate(fn)` rendu perum use pannina, output order guaranteed illa.',
                    },
                ],
            },
        ],
        realProjectExample: [
            {
                label: '1',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Nammoda GraphQL Todo App-la Promise and async/await execution order purinjukka:',
                    },
                    {
                        type: 'code',
                        text: `async function getTodos() {
        console.log("Resolver started");

        const todos = await prisma.todo.findMany();

        console.log("Database response received");

        return todos;
        }

        console.log("Request received");

        getTodos();

        process.nextTick(() => {
        console.log("Next Tick");
        });

        Promise.resolve().then(() => {
        console.log("Promise callback");
        });

        console.log("Request processing");`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Execution flow:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Request received print aagum.',
                            '`getTodos()` call aagum.',
                            'Resolver started print aagum.',
                            'Database query request aagi `await` continuation suspend aagum.',
                            'Request processing print aagum.',
                            'Next Tick callback execute aagum.',
                            'Promise callback execute aagum.',
                            'Database response vandha piragu Database response received print aagum (timing depend pannurathala exact time fixed illa).',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Indha concept nammoda GraphQL Yoga + Prisma backend-la asynchronous request execution understand panna useful-ah irukkum.',
                    },
                ],
            },
        ],
    }),
];
