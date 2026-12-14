import type { IQuestion } from '@/types';

import { createQuestion } from '@/lib/questions/create-question';
import NodeArchitectureImg from '@/public/concept/nodejs/nodejs-architecture.jpg';
import RuntimeEnvironmentImg from '@/public/concept/nodejs/runtime-environment.jpg';
import NodeRealProjectExample from '@/public/concept/nodejs/node-real-project-example.png';
import NodeJsSystemImg from '@/public/concept/nodejs/nodejs-system.jpg';
import V8EngineImg from '@/public/concept/nodejs/v8-engine.jpg';
import LibuvImg from '@/public/concept/nodejs/libuv-img.png';

export const nodeFundConceptSet1: IQuestion[] = [
    createQuestion({
        id: 'node-js-1',
        topicId: 'nodejs',
        title: 'What is Node.js?',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**What – Concept enna?**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Node.js is an open-source, cross-platform JavaScript runtime environment.',
                            'Simple-ah sollanumna, JavaScript-a browser-ku veliya execute panna help panra runtime environment dhaan Node.js.',
                        ],
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'JavaScript – Programming language.',
                            'V8 – JavaScript Engine.',
                            'Node.js – JavaScript Runtime Environment.',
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
                        text: '**Why – Ethukku use pannuvom??**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Initially JavaScript mostly browser-la frontend development-ku use pannittu irundhom.',
                            'But backend development-kum JavaScript use panna developers-ku oru way thevai pattuchu.',
                            'Adhukkaga Node.js introduce pannanga.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Node.js use panni namma:**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'REST APIs create pannalam.',
                            'Backend applications develop pannalam.',
                            'Database connect pannalam.',
                            'File operations perform pannalam.',
                            'HTTP requests handle pannalam.',
                            'Real-time applications build pannalam.',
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
                        text: 'Node.js internal working-la three important components understand pannanum.',
                    },
                    {
                        type: 'image',
                        url: NodeArchitectureImg,
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '`V8 Engine:` JavaScript code-a execute pannum.',
                            '`libuv:` Asynchronous operations, event loop and I/O handling-ku support provide pannum.',
                            '`Node.js APIs:` File System, HTTP, Events madhiri backend functionalities provide pannum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Overall, namma JavaScript code Node.js runtime moolama execute aagum. V8 JavaScript execute pannum; libuv asynchronous operations handle panna help pannum.',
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
                        text: '**app.js**',
                    },
                    {
                        type: 'code',
                        text: `const message = "Hello Node.js!";

                        console.log(message);

                        const add = (a, b) => a + b;

                        console.log(add(10, 20));`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Terminal-la execute pannunga:**',
                    },
                    {
                        type: 'paragraph',
                        text: '`node app.js`',
                    },
                    {
                        type: 'paragraph',
                        text: '**Output:**',
                    },
                    {
                        type: 'code',
                        text: `Hello Node.js!
                            30`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Explanation:** Browser open pannama terminal-laye JavaScript execute aaguthu. Idhu Node.js-oda basic functionality.',
                    },
                ],
            },
        ],
        realProjectExample: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: ['Namma existing GraphQL Todo application consider pannuvom.'],
                    },
                    {
                        type: 'code',
                        text: `React Frontend
                                |
                                | GraphQL Request
                                v
                            Node.js Runtime
                                |
                                v
                            GraphQL Yoga Server
                                |
                                v
                            Prisma ORM
                                |
                                v
                            PostgreSQL Database`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Indha application-la:**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'React UI handle pannuthu.',
                            'Node.js backend JavaScript execution environment provide pannuthu.',
                            'GraphQL Yoga API requests handle pannuthu.',
                            'Prisma database operations perform pannuthu.',
                            'PostgreSQL data store pannuthu.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Important:** GraphQL Yoga itself Node.js illa. Adhu Node.js runtime-la execute aagura server framework.',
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
                            `Node.js is an open-source, cross-platform JavaScript runtime environment built on Google's V8 engine.`,
                            'It allows us to execute JavaScript outside the browser.',
                            'It uses an event-driven, non-blocking I/O model, which makes it suitable for building scalable backend applications and APIs.',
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
                            'Node.js enpathu Google-oda V8 engine use panni build pannina JavaScript runtime environment.',
                            'Idha use panni browser-ku veliya JavaScript execute pannalam.',
                            'Idhu event-driven and non-blocking I/O model use panrathunaala scalable backend applications and APIs build panna useful-ah irukkum.',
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
                            '**Oru example eduthuppom.**',
                            'Namma React application develop pannumbodhu JavaScript browser-la execute aagum.',
                            'Aana backend-la API create pannanum, database connect pannanum, file read pannanum na JavaScript-ku additional runtime support thevai.',
                            'Node.js andha support provide pannuthu.',
                            'So React frontend-ku JavaScript use panra madhiriye, Node.js use panni backend-layum JavaScript write pannalam.',
                        ],
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-2',
        topicId: 'nodejs',
        title: 'Node.js vs Browser JavaScript',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**What – Concept enna?**',
                    },
                    {
                        type: 'paragraph',
                        text: 'JavaScript rendu different environments-la execute aagum:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**Browser Environment** – Chrome, Firefox, Edge madhiri browsers-la JavaScript execute aagum.',
                            '**Node.js Environment** – Browser illama system/server-la JavaScript execute aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Rendu environment-layum JavaScript language same dhaan. Aana available APIs and execution environment different-ah irukkum.',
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
                        text: '**Why – Ethukku use pannuvom??**',
                    },
                    {
                        type: 'paragraph',
                        text: 'Indha difference understand pannina, frontend and backend development-la JavaScript eppadi work aaguthunu clear-ah puriyum.',
                    },
                    {
                        type: 'paragraph',
                        text: '**Browser JavaScript use cases:**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'DOM manipulation.',
                            'Button click handling.',
                            'Form validation.',
                            'Browser storage.',
                            'UI interactions.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Node.js use cases::**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'REST APIs create pannalam.',
                            'Database operations.',
                            'File handling.',
                            'HTTP server creation.',
                            'Backend business logic.',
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
                        type: 'image',
                        url: RuntimeEnvironmentImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Indha diagram-la rendu environments compare pannirukkom.',
                    },
                    {
                        type: 'paragraph',
                        text: '**Browser Environment:**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'JavaScript browser-la execute aagum.',
                            'Browser APIs available-ah irukkum.',
                            '`window, document, localStorage` access pannalam.',
                            'DOM manipulate pannalam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Node.js Environment:**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'JavaScript Node.js runtime-la execute aagum.',
                            'Node.js APIs available-ah irukkum.',
                            '`fs, path, http, process` use pannalam.',
                            'Direct-ah browser DOM access panna mudiyadhu.',
                        ],
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Important Difference',
                            toolA: 'Feature',
                            toolB: 'Browser JS',
                            toolC: 'Node.js',
                            comparison: [
                                {
                                    toolA: 'JavaScript Engine',
                                    toolB: 'V8 (Chrome)',
                                    toolC: 'V8',
                                },
                                {
                                    toolA: 'DOM',
                                    toolB: 'Available',
                                    toolC: 'Not available by default',
                                },
                                {
                                    toolA: 'Window',
                                    toolB: 'Available',
                                    toolC: 'Not available',
                                },
                                {
                                    toolA: 'Document',
                                    toolB: 'Available',
                                    toolC: 'Not available',
                                },
                                {
                                    toolA: 'localStorage',
                                    toolB: 'Available',
                                    toolC: 'Not built-in',
                                },
                                {
                                    toolA: 'File System',
                                    toolB: 'Restricted browser APIs',
                                    toolC: 'Node.js fs',
                                },
                                {
                                    toolA: 'HTTP Server',
                                    toolB: 'Not directly',
                                    toolC: 'Supported',
                                },
                                {
                                    toolA: 'process',
                                    toolB: `Not Node's process`,
                                    toolC: 'Available',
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
                        text: '**Example 1 – Browser JavaScript**',
                    },
                    {
                        type: 'code',
                        text: `console.log(window);
                            console.log(document);
                            console.log(localStorage);`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Browser console-la execute pannina browser objects access panna mudiyum.',
                    },
                    {
                        type: 'paragraph',
                        text: '**Example 2 – Node.js**',
                    },
                    {
                        type: 'paragraph',
                        text: '**Create app.js:**',
                    },
                    {
                        type: 'code',
                        text: `console.log(typeof window);
                            console.log(typeof document);

                            console.log(typeof process);
                            console.log(typeof global);`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Run: node app.js',
                    },
                    {
                        type: 'paragraph',
                        text: '**Output:**',
                    },
                    {
                        type: 'code',
                        text: `undefined
                            undefined
                            object
                            object`,
                    },
                    {
                        type: 'heading',
                        text: 'Explanation:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`window` - Node.js-la available illa.',
                            '`document` - Node.js-la available illa.',
                            '`process` – Node.js global object.',
                            '`global` – Node.js global object.',
                        ],
                    },
                ],
            },
        ],
        realProjectExample: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: ['Namma existing GraphQL Todo application consider pannuvom.'],
                    },
                    {
                        type: 'paragraph',
                        text: 'Namma GraphQL Todo application consider pannuvom.',
                    },
                    {
                        type: 'image',
                        url: NodeRealProjectExample,
                    },
                    {
                        type: 'bullets',
                        items: [
                            '**Namma project-la:**',
                            'React frontend browser environment-la run aaguthu.',
                            'GraphQL Yoga backend Node.js environment-la run aaguthu.',
                            'Frontend-la window, document use pannalam.',
                            'Backend-la process, fs, http use pannalam.',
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
                            'JavaScript can run in both browser and Node.js environments.',
                            'Browser JavaScript is mainly used for frontend operations like DOM manipulation and user interactions.',
                            'Node.js is used to execute JavaScript outside the browser, mainly for backend development, file handling and server-side operations.',
                            'Both can use the V8 engine, but they provide different APIs.',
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
                            'JavaScript browser and Node.js rendu environments-layum execute aagum.',
                            'Browser JavaScript mainly DOM manipulation and user interactions-ku use pannuvom.',
                            'Node.js browser-ku veliya JavaScript execute panna use pannuvom, mainly backend development, file handling and server-side operations-ku. Rendum V8 engine use pannalam, but available APIs different-ah irukkum',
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
                        text: 'Oru simple example eduthuppom.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Namma React application-la:',
                    },
                    {
                        type: 'code',
                        text: 'document.getElementById("title");',
                    },
                    {
                        type: 'paragraph',
                        text: 'Indha code browser-la work aagum. Yenna browser document API provide pannuthu.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Aana Node.js-la:',
                    },
                    {
                        type: 'code',
                        text: 'document.getElementById("title");',
                    },
                    {
                        type: 'paragraph',
                        text: 'Execute panna ReferenceError varum., Yen?, Node.js ku browser DOM API available illa, Adhe ,adhiri Node.js la',
                    },
                    {
                        type: 'code',
                        text: `const fs = require("node:fs");

                            fs.readFileSync("data.txt", "utf8");`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Indha code file system access panna use pannalam.',
                            'Browser JavaScript-ku Node.js `fs` module built-in-ah available illa.',
                            '**Remember:** JavaScript language same. Aana runtime environment and available APIs different.',
                        ],
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-3',
        topicId: 'nodejs',
        title: 'Node.js Architecture',
        difficulty: 'Advanced',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**What – Concept enna?**',
                    },
                    {
                        type: 'paragraph',
                        text: 'Node.js Architecture na, Node.js internally eppadi JavaScript code execute pannuthu, asynchronous operations eppadi handle pannuthu, operating system-oda eppadi communicate pannuthunu explain panra structure.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Node.js architecture-la important components:',
                    },
                    {
                        type: 'sub-items',
                        items: ['V8 Engine', 'Node.js APIs', 'Event Loop', 'libuv', 'Thread Pool', 'Operating System'],
                    },
                    {
                        type: 'paragraph',
                        text: 'Rendu environment-layum JavaScript language same dhaan. Aana available APIs and execution environment different-ah irukkum.',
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
                        text: '**Node.js architecture understand pannina:**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Node.js eppadi multiple requests handle pannuthu nu understand pannalam.',
                            'Asynchronous operations eppadi work aaguthunu therinjukkalam.',
                            'Blocking vs Non-blocking difference puriyum.',
                            'Event Loop and Thread Pool responsibility understand pannalam.',
                            'Backend performance eppadi improve pannalam nu therinjukkalam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Node.js use cases::**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'REST APIs create pannalam.',
                            'Database operations.',
                            'File handling.',
                            'HTTP server creation.',
                            'Backend business logic.',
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
                        type: 'image',
                        url: NodeJsSystemImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Indha image-la irukkura flow-a left to right understand pannuvom.',
                    },
                    {
                        type: 'paragraph',
                        text: '**Step 1 – Application**',
                    },
                    {
                        type: 'paragraph',
                        text: 'Namma Node.js application-la JavaScript code write pannuvom.',
                    },
                    {
                        type: 'paragraph',
                        text: '**Example:** `fs.readFile(), http.createServer().`',
                    },
                    {
                        type: 'paragraph',
                        text: '**Step 2 – V8 Engine**',
                    },
                    {
                        type: 'paragraph',
                        text: 'Namma JavaScript code-a V8 engine execute pannum.',
                    },
                    {
                        type: 'paragraph',
                        text: 'V8 JavaScript code-a machine code-ah compile panni execute pannum.',
                    },
                    {
                        type: 'paragraph',
                        text: '**Step 3 – Node.js Bindings / APIs**',
                    },
                    {
                        type: 'paragraph',
                        text: 'Namma JavaScript-la `fs, http` madhiri Node.js built-in APIs call pannumbodhu, Node.js runtime underlying native functionality-oda communicate pannum.',
                    },
                    {
                        type: 'paragraph',
                        text: '**Step 4 – libuv**',
                    },
                    {
                        type: 'paragraph',
                        text: 'libuv asynchronous I/O and Event Loop functionality provide pannum.',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '**For examples:**',
                            'File system operations',
                            'Timers',
                            'Asynchronous I/O',
                            'Thread Pool operations',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Step 5 – Operating System**',
                    },
                    {
                        type: 'paragraph',
                        text: 'Actual file access, network operations madhiri system-level work-ku Operating System services use pannappadum.',
                    },
                    {
                        type: 'paragraph',
                        text: '**Step 6 – Callback Execution**',
                    },
                    {
                        type: 'paragraph',
                        text: 'Asynchronous operation complete aanadhum, corresponding callback execute aagum. JavaScript callback V8 moolama main JavaScript thread-la execute aagum.',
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
                        text: 'Indha example-a un system-la execute panni paaru.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Step 1: data.txt create pannunga.',
                    },
                    {
                        type: 'code',
                        text: `Hello, this is Node.js architecture.`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Step 2: app.js create pannunga.',
                    },
                    {
                        type: 'code',
                        text: `const fs = require("node:fs");

                            console.log("Start");

                            fs.readFile("data.txt", "utf8", (error, data) => {
                            if (error) {
                                console.log(error);
                                return;
                            }

                            console.log("File Content:", data);
                            });

                            console.log("End");`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Step 3: Execute pannunga - node app.js',
                    },
                    {
                        type: 'paragraph',
                        text: '**Expected Output:**',
                    },
                    {
                        type: 'code',
                        text: `Start
                            End
                            File Content: Hello, this is Node.js architecture.`,
                    },
                    {
                        type: 'heading',
                        text: 'Why this output?',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`fs.readFile()` asynchronous operation. So file read complete aagura varaikkum wait pannama next statement execute aaguthu.',
                            'Idhoda internal mechanism-a namma next Event Loop topic-la detailed-ah learn pannuvom.',
                        ],
                    },
                ],
            },
        ],
        realProjectExample: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: ['Namma existing GraphQL Todo application consider pannuvom.'],
                    },
                    {
                        type: 'paragraph',
                        text: '`server/index.ts` file-la:',
                    },
                    {
                        type: 'code',
                        text: `import { createServer } from 'node:http';
                            import { createYoga } from 'graphql-yoga';

                            const yoga = createYoga({
                            graphqlEndpoint: '/graphql',
                            });

                            const server = createServer(yoga);

                            server.listen(4000);`,
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Indha code-la:',
                            toolA: 'Component',
                            toolB: 'Responsibility',
                            comparison: [
                                {
                                    toolA: 'Node.js',
                                    toolB: 'Backend runtime',
                                },
                                {
                                    toolA: 'V8',
                                    toolB: 'JavaScript execution',
                                },
                                {
                                    toolA: 'HTTP Module',
                                    toolB: 'HTTP server functionality',
                                },
                                {
                                    toolA: 'libuv',
                                    toolB: 'Event Loop and asynchronous I/O',
                                },
                                {
                                    toolA: 'GraphQL Yoga',
                                    toolB: 'GraphQL request handling',
                                },
                                {
                                    toolA: 'Prisma',
                                    toolB: 'Database operations',
                                },
                            ],
                        },
                    },
                    {
                        type: 'paragraph',
                        text: 'User GraphQL request send pannumbodhu Node.js HTTP server request receive pannum. GraphQL Yoga request process pannum. Resolver moolama Prisma database query execute pannum.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Ippadi namma existing project-layum Node.js architecture work aaguthu.',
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
                            'Node.js architecture consists of several components, including the V8 engine, Node.js APIs, libuv, the Event Loop and the operating system.',
                            'V8 executes JavaScript code, while Node.js APIs provide functionalities like file system and HTTP operations.',
                            'libuv handles asynchronous I/O and the Event Loop.',
                            'This architecture allows Node.js to handle multiple concurrent requests efficiently.',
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
                            'Node.js architecture-la V8 engine, Node.js APIs, libuv, Event Loop and Operating System important components-ah irukkum.',
                            'V8 JavaScript code execute pannum. Node.js APIs file system and HTTP functionalities provide pannum.',
                            'libuv asynchronous I/O and Event Loop handle pannum. Indha architecture moolama Node.js multiple requests efficiently handle panna mudiyum.',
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
                        text: 'Ippo oru simple scenario consider pannuvom.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Namma application-la oru file read pannanum.',
                    },
                    {
                        type: 'code',
                        text: `const fs = require("node:fs");

                            fs.readFile("data.txt", "utf8", (error, data) => {
                            if (error) {
                                console.log(error);
                                return;
                            }

                            console.log(data);
                            });

                            console.log("Next operation");`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Indha code browser-la work aagum. Yenna browser document API provide pannuthu.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Enna nadakkum?',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'First JavaScript code V8 engine-la execute aagum.',
                            '`fs.readFile()` call pannuvom.',
                            'Node.js File System API underlying I/O operation-ku request pannum.',
                            'File read operation asynchronous-ah proceed aagum.',
                            'Meanwhile, JavaScript next statement execute pannum.',
                            'File read complete aanadhum callback execute aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `Next operation
                            File content...`,
                    },
                    {
                        type: 'paragraph',
                        text: `**Idhula important point:** File read complete aagura varaikkum JavaScript execution block aagama continue aaguthu.`,
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-4',
        topicId: 'nodejs',
        title: 'V8 JavaScript Engine',
        difficulty: 'Advanced',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**What – Concept enna?**',
                    },
                    {
                        type: 'paragraph',
                        text: 'V8 is an open-source JavaScript engine developed by Google.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Idhu JavaScript code-a execute panna use aagura engine.',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Chrome browser V8 engine use pannuthu.',
                            'Node.js-um V8 engine use pannuthu.',
                            'V8 JavaScript code-a machine code-ah compile panni execute pannum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Simple definition:** V8 is a JavaScript engine that compiles and executes JavaScript code.',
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
                        text: '**Computer-ku namma write panra JavaScript code direct-ah puriyadhu.**',
                    },
                    {
                        type: 'paragraph',
                        text: 'Adha machine execute panna suitable instructions-ah convert pannanum.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Adhukkuthaan V8 engine use pannuvom.',
                    },
                    {
                        type: 'paragraph',
                        text: 'V8 oda main responsibilities:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'JavaScript code execute pannum.',
                            'JavaScript code compile pannum.',
                            'Runtime performance optimize pannum.',
                            'Memory management handle pannum.',
                            'Garbage Collection perform pannum.',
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
                        type: 'image',
                        url: V8EngineImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'V8 internal working-a simple-ah understand pannuvom.',
                    },
                    {
                        type: 'paragraph',
                        text: '**Step 1 – JavaScript Source Code**',
                    },
                    {
                        type: 'paragraph',
                        text: 'Namma JavaScript code write pannuvom.',
                    },
                    {
                        type: 'code',
                        text: `const a = 10;
                            const b = 20;

                            console.log(a + b);`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Step 2 – Parsing**',
                    },
                    {
                        type: 'paragraph',
                        text: 'V8 JavaScript code-a analyze panni syntax structure create pannum. Indha structure-ku AST (Abstract Syntax Tree) nu peru.',
                    },
                    {
                        type: 'paragraph',
                        text: '**Step 3 – Ignition Interpreter**',
                    },
                    {
                        type: 'paragraph',
                        text: 'V8-oda Ignition interpreter, bytecode generate panni execute pannum.',
                    },
                    {
                        type: 'paragraph',
                        text: '**Step 4 – Optimization**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Frequently execute aagura code-a V8 identify pannum.',
                            'Adhoda performance improve panna optimize pannum.',
                            'Modern V8-la Sparkplug, Maglev and TurboFan madhiri compilation technologies use pannappaduthu.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Step 5 – Machine Code Execution**',
                    },
                    {
                        type: 'paragraph',
                        text: 'Optimized code machine code-ah compile aagi execute aagum',
                    },
                    {
                        type: 'code',
                        text: `V8 Execution Flow
                            JavaScript Source Code
                            ↓
                            Parser – AST
                            ↓
                            Ignition – Bytecode
                            ↓
                            JIT Optimization – Sparkplug / Maglev / TurboFan
                            ↓
                            Machine Code Execution`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Note:** Idhu simplified execution flow. V8 execution and optimization stages internally innum complex-ah irukkum.',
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
                            'V8 is an open-source JavaScript engine developed by Google.',
                            'It is used by Chrome and Node.js to execute JavaScript code.',
                            'V8 uses an interpreter and JIT compilation techniques to execute and optimize JavaScript code.',
                            'It also handles memory management and garbage collection.',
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
                            'V8 enpathu Google develop pannina open-source JavaScript engine.',
                            'Idha Chrome and Node.js JavaScript code execute panna use pannuvanga.',
                            'V8 interpreter and JIT compilation techniques use panni JavaScript code execute and optimize pannum.',
                            'Idhu memory management and garbage collection-um handle pannum.',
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
                        text: 'Oru simple example eduthuppom.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Namma JavaScript-la:',
                    },
                    {
                        type: 'code',
                        text: `const result = 10 + 20;

                            console.log(result);`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Ippadi code write pannirukkom. Computer-ku JavaScript syntax direct-ah puriyadhu.',
                    },
                    {
                        type: 'paragraph',
                        text: 'So V8 engine:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'First code-a parse pannum.',
                            'AST create pannum.',
                            'Bytecode generate pannum.',
                            'Code execute pannum.',
                            'Frequently run aagura code-ku optimization apply pannalam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Idhanaala JavaScript efficient-ah execute aaguthu.',
                    },
                    {
                        type: 'paragraph',
                        text: `**Important:** V8 engine JavaScript execution mattum illa, memory management-um handle pannuthu.`,
                    },
                ],
            },
        ],
        simpleExample: [
            {
                label: '1',
                blocks: [
                    {
                        type: 'code',
                        text: `function calculateTotal(price, quantity) {
                            return price * quantity;
                            }

                            for (let i = 0; i < 100000; i++) {
                            calculateTotal(100, 5);
                            }

                            console.log("Calculation completed");`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Indha example-la:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'calculateTotal() JavaScript function.',
                            'V8 indha function execute pannum.',
                            'Frequently execute aagura code-a V8 optimize panna try pannum.',
                            'Optimization moolama repeated execution faster-ah nadakka help aagum.',
                        ],
                    },
                ],
            },
        ],
        realProjectExample: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: ['Namma GraphQL Todo application consider pannuvom.'],
                    },
                    {
                        type: 'code',
                        text: `const todos = await prisma.todo.findMany();

                            return todos;`,
                    },
                    {
                        type: 'paragraph',
                        text: `Indha code execute aagumbodhu:`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Node.js runtime JavaScript execution environment provide pannum.',
                            'V8 indha JavaScript code execute pannum.',
                            'Prisma database query perform panna required operations initiate pannum.',
                            'Database response asynchronous-ah receive aagum.',
                            'V8 callback / Promise continuation execute pannum.',
                        ],
                    },
                    {
                        type: 'bullets',
                        items: [
                            '**Inga important distinction:**',
                            'V8 indha JavaScript code execute pannum.',
                            'Prisma – Database access handle pannum.',
                            'Database response asynchronous-ah receive aagum.',
                            'Node.js and libuv – Runtime and asynchronous I/O support provide pannum.',
                        ],
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-5',
        topicId: 'nodejs',
        title: 'Explain libuv',
        difficulty: 'Advanced',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**What – Concept enna?**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'libuv is a cross-platform C library used by Node.js to handle asynchronous I/O operations and the Event Loop.',
                            'Simple-ah sollanumna, Node.js-la asynchronous operations handle panna help panra library dhaan libuv.',
                            'libuv oda main responsibilities:',
                        ],
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Event Loop provide pannum.',
                            'Asynchronous I/O operations handle pannum.',
                            'Timers manage pannum.',
                            'Operating System-oda I/O operations coordinate pannum.',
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
                        text: '**Oru example consider pannuvom.**',
                    },
                    {
                        type: 'paragraph',
                        text: 'Namma Node.js application-la 3 operations irukku:',
                    },
                    {
                        type: 'sub-items',
                        items: ['JavaScript calculation.', 'File read operation.', 'HTTP request.'],
                    },
                    {
                        type: 'paragraph',
                        text: 'File read aagura varaikkum JavaScript execution wait panna vendiyadhu illa. libuv asynchronous operations handle panna help pannurathunaala, JavaScript main thread vera work continue panna mudiyum.',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '**Main benefits:**',
                            'Non-blocking I/O.',
                            'Efficient request handling.',
                            'Asynchronous operations.',
                            'Event Loop management.',
                            'Thread Pool support.',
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
                        text: 'First indha simple architecture flow paaru.',
                    },
                    {
                        type: 'image',
                        url: LibuvImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Ippo oru file read example moolama understand pannuvom.',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Step 1: JavaScript-la fs.readFile() call pannuvom.',
                            'Step 2: Node.js File System API request-a libuv-kku coordinate pannum.',
                            'Step 3: libuv Thread Pool use panni file read operation perform pannum.',
                            'Step 4: File read complete aanadhum completion notification ready aagum.',
                            'Step 5: Event Loop callback execute panna schedule pannum.',
                            'Step 6: Callback V8 main JavaScript thread-la execute aagum.',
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
                            'libuv is a cross-platform C library used by Node.js to handle asynchronous I/O operations.',
                            'It provides the Event Loop and Thread Pool. It helps Node.js perform non-blocking operations such as file system operations and network I/O, allowing the main JavaScript thread to continue executing other tasks.',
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
                            'libuv enpathu Node.js use panra cross-platform C library.',
                            'Idhu Event Loop and Thread Pool provide pannuthu. File System and Network I/O madhiri asynchronous operations handle panna help pannuthu.',
                            'Idhanaala main JavaScript thread block aagama other tasks execute panna mudiyum.',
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
                            '**Oru real-life example eduthuppom.**',
                            'Imagine namma Todo application-la 100 users same time-la request send panranga.',
                            'Andha requests-la sila database operations, sila file operations irukkalam.',
                            'Oru file read operation complete aagura varaikkum main JavaScript thread wait pannina application slow aagidum.',
                            'Adhanala libuv asynchronous operations handle panna help pannuthu.',
                        ],
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'File read operation-ku Thread Pool use pannalam.',
                            'Network operations-ku Operating System asynchronous I/O mechanisms use pannalam.',
                            'Operation complete aanadhum Event Loop callback execution coordinate pannum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: `**Important:** libuv itself JavaScript execute pannaathu. JavaScript execution V8 responsibility. libuv asynchronous operations and Event Loop support provide pannuthu.`,
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'V8 vs libuv – Important Interview Comparison',
                            toolA: 'V8 Engine',
                            toolB: 'libuv',
                            comparison: [
                                {
                                    toolA: 'JavaScript Engine',
                                    toolB: 'C Library',
                                },
                                {
                                    toolA: 'JavaScript execute pannum',
                                    toolB: 'Async I/O handle panna help pannum',
                                },
                                {
                                    toolA: 'Compilation and optimization',
                                    toolB: 'Event Loop',
                                },
                                {
                                    toolA: 'Memory management',
                                    toolB: 'Thread Pool',
                                },
                                {
                                    toolA: 'Garbage Collection',
                                    toolB: 'I/O coordination',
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
                        text: 'Indha code execute panni paaru.',
                    },
                    {
                        type: 'code',
                        text: `// app.js
                            const fs = require("node:fs");

                            console.log("Start");

                            fs.readFile("data.txt", "utf8", (error, data) => {
                            if (error) {
                                console.log(error);
                                return;
                            }

                            console.log("File Reading Completed");
                            console.log(data);
                            });

                            console.log("End");`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `Start
End
File Reading Completed
Hello Node.js`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Explanation:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`Start` first execute aagum.',
                            '`fs.readFile()` asynchronous operation initiate pannum.',
                            'JavaScript next statement-ku move aagum.',
                            '`End` print aagum.',
                            'File read complete aanadhum callback execute aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Idhula libuv asynchronous file operation handle panna support pannuthu.',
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
                        text: 'Namma GraphQL Todo application consider pannuvom.',
                    },
                    {
                        type: 'paragraph',
                        text: 'server/index.ts-la:',
                    },
                    {
                        type: 'code',
                        text: `const server = createServer(yoga);

server.listen(4000);`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Indha server multiple incoming HTTP requests handle panna Node.js runtime, V8, libuv and OS networking mechanisms coordinate panni work pannum.',
                    },
                    {
                        type: 'paragraph',
                        text: 'For example:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'React frontend GraphQL request send pannum.',
                            'Node.js HTTP server request receive pannum.',
                            'GraphQL Yoga request process pannum.',
                            'Prisma database operation perform pannum.',
                            'Asynchronous operation complete aanadhum JavaScript continuation execute aagum.',
                            'Response frontend-ku send aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Inga libuv Event Loop and asynchronous I/O handling-la important role play pannuthu.',
                    },
                ],
            },
        ],
    }),
];
