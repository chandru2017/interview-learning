import type { IQuestion } from '@/types';

import { createQuestion } from '@/lib/questions/create-question';
import WorkerThreadsFlowImg from '@/public/concept/nodejs/workers-flow.png';

export const nodeCoreModuleConceptSet3: IQuestion[] = [
    createQuestion({
        id: 'node-js-27',
        topicId: 'nodejs',
        title: 'Worker Threads in Node.js',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Node.js-la JavaScript code normally main thread-la execute aagum; Worker Threads use panni separate threads-la JavaScript code execute pannalam.',
                            'Idhu mainly CPU-intensive tasks-ah (heavy calculations, image processing, large data processing, encryption and hashing) main thread-la irundhu separate-ah run panna help pannum.',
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
                        text: 'Normal-ah Node.js main thread-la heavy calculation run aana Event Loop block aagalam. Worker Threads use pannina:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Heavy tasks separate thread-la execute aagum.',
                            'Main thread responsive-ah irukkum.',
                            'Multiple CPU-intensive tasks parallel-ah process pannalam.',
                            'Application performance improve aagalam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Important: Every task-kum Worker Threads vendiyathu illa; normal API requests and I/O operations-ku usually asynchronous Node.js APIs podhum.',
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
                        text: 'Worker Threads `node:worker_threads` module use panni create pannuvom; main thread and worker thread message passing moolama communicate pannum.',
                    },
                    {
                        type: 'image',
                        url: WorkerThreadsFlowImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Communication & lifecycle APIs:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`postMessage()` – Data send panna.',
                            '`message` event – Data receive panna.',
                            '`worker.on("error")` – Worker errors handle panna.',
                            '`worker.terminate()` – Worker-ah stop panna.',
                        ],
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
                            'Worker Threads allow us to run JavaScript in separate threads in Node.js.',
                            'We mainly use them for CPU-intensive tasks like heavy calculations or image processing.',
                            'This helps keep the main thread and Event Loop responsive.',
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
                            'Worker Threads use panni Node.js-la separate threads create pannalam.',
                            'Heavy calculations and image processing madhiri CPU-intensive tasks-ah separate thread-la execute pannalam.',
                            'Idhanala main thread and Event Loop responsive-ah irukkum.',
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
                        text: 'Oru API request handle pannumbodhu heavy calculation execute panna vendiyirundha:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Main thread Worker-ah create pannum.',
                            'Heavy calculation Worker thread-la execute aagum.',
                            'Main thread other requests-ah handle pannite irukkum.',
                            'Worker result-ah main thread-ku send pannum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'One important point: Node.js libuv Thread Pool and Worker Threads rendu different; libuv Thread Pool certain async operations-ku use aagum, Worker Threads-la namma JS code separate thread-la run pannalam.',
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
                        text: '`main.js`:',
                    },
                    {
                        type: 'code',
                        text: `const { Worker } = require("node:worker_threads");

        const worker = new Worker("./worker.js");

        worker.on("message", (result) => {
        console.log("Worker Result:", result);
        });

        worker.on("error", (error) => {
        console.error("Worker Error:", error);
        });

        worker.on("exit", (code) => {
        console.log("Worker exited:", code);
        });

        console.log("Main thread is running");`,
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '`worker.js`:',
                    },
                    {
                        type: 'code',
                        text: `const { parentPort } = require("node:worker_threads");

        let total = 0;

        for (let i = 0; i < 100000000; i++) {
        total += i;
        }

        parentPort.postMessage(total);`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Expected output (timing asynchronous-ah irukkum; order guaranteed illa):',
                    },
                    {
                        type: 'code',
                        text: `Main thread is running
        Worker Result: 4999999950000000
        Worker exited: 0`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Worker Threads: Multiple threads in same process; CPU-intensive tasks-ku useful; `SharedArrayBuffer` use panni memory share pannalam.',
                            'Cluster: Multiple Node.js processes with separate memory space; multiple processes-la server requests distribute panna useful.',
                        ],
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
                        text: 'Namma GraphQL Todo App-la future-la large CSV report generate panna vendiyirundha:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Main thread – GraphQL API requests handle pannum.',
                            'Worker Thread – Large data calculations or CPU-heavy report processing handle pannum.',
                            'Worker result – Main thread-ku return pannum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Idhu hypothetical enhancement; current Todo project-la Worker Threads implement pannala.',
                    },
                ],
            },
        ],
    }),
];
