import type { IQuestion } from '@/types';

import { createQuestion } from '@/lib/questions/create-question';

export const nodeModuleProjectSetupConceptSet2: IQuestion[] = [
    createQuestion({
        id: 'node-js-33',
        topicId: 'nodejs',
        title: 'Environment Variables in Node.js',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Environment Variables na application-oda configuration values-ah code-ku veliya store pannurathu (e.g., Database URL, API keys, JWT secret, Server port, Application environment).',
                            'Node.js-la environment variables access panna `process.env` use pannuvom.',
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
                        text: 'Environment Variables use panradhoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Sensitive information-ah source code-la hardcode pannaama irukka.',
                            'Development and production configurations separate-ah maintain panna.',
                            'Database credentials secure-ah manage panna.',
                            'Same application-ah different environments-la run panna.',
                            'Deployment time-la configuration easy-ah change panna.',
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
                        text: 'Node.js-la `process.env` object moolama environment variables access pannalam.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Steps & important points:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Step 1: `.env` file create pannuvom (`PORT=4000`, `DATABASE_URL=...`, `NODE_ENV=development`).',
                            'Step 2: Load variables using built-in `node --env-file=.env server.js` or `dotenv` (`pnpm add dotenv`, `require("dotenv").config()`).',
                            'Step 3: Access variables via `process.env.PORT`, `process.env.DATABASE_URL`.',
                            'Important points:',
                        ],
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '`process.env` values usually strings-ah irukkum.',
                            'Missing variable `undefined` return pannum.',
                            'Number thevai na `Number(process.env.PORT)` use pannalam.',
                            '`.env` file-ah Git-la commit panna koodathu.',
                            '`.env.example` file-la sample variable names maintain pannalam; real secrets include panna koodathu.',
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
                            'Environment variables are used to store application configuration outside the source code.',
                            'In Node.js, we access them using process.env.',
                            'We use them for database URLs, API keys, secrets, and environment-specific settings.',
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
                            'Environment variables application configuration-ah source code-ku veliya store panna use pannuvom.',
                            'Node.js-la `process.env` use panni access pannalam.',
                            'Database URL, API keys and secrets madhiri values-ku use pannuvom.',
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
                        text: 'Namma Todo App local-la run pannumbodhu local database URL use pannalam; production-la Neon database URL use pannuvom. Same code maintain panni environment variable mattum change pannina podhum:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Development-la `PORT=4000`; production-la hosting platform provide panra port.',
                            'Development database and production database separate-ah configure pannalam.',
                            'Security point: `.env` file-la irukkura secrets frontend browser-ku expose aaga koodathu; backend-la mattum access pannanum.',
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
                        text: '`.env` file:',
                    },
                    {
                        type: 'code',
                        text: `PORT=5000
        NODE_ENV=production`,
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '`server.js`:',
                    },
                    {
                        type: 'code',
                        text: `const port = Number(process.env.PORT) || 4000;

        const environment = process.env.NODE_ENV || "development";

        console.log("Port:", port);
        console.log("Environment:", environment);`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Run with `node --env-file=.env server.js`. Output:',
                    },
                    {
                        type: 'code',
                        text: `Port: 5000
        Environment: production`,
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
                        text: 'Namma GraphQL Todo App-la already environment variables use pannirukkom:',
                    },
                    {
                        type: 'code',
                        text: `// .env
        DATABASE_URL=your_database_url
        FRONTEND_URL=http://localhost:5173

        // Backend
        const databaseUrl = process.env.DATABASE_URL;
        const frontendUrl = process.env.FRONTEND_URL;`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`DATABASE_URL` – Neon PostgreSQL connection.',
                            '`FRONTEND_URL` – CORS configuration.',
                            'Render deployment-la production environment variables configure pannirukkom.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Idhanala local and production environments-ku different configuration maintain pannalam.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-34',
        topicId: 'nodejs',
        title: 'Node.js with TypeScript',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Node.js with TypeScript na, Node.js backend application-ah JavaScript-ku badhila TypeScript use panni develop pannurathu. TypeScript is a superset of JavaScript with type checking, interfaces, type aliases, generics, and better code editor support.',
                            '**Important:** Node.js directly TypeScript-ah execute panna traditional setup-la mudiyathu; usually TypeScript code-ah JavaScript-ah compile panni Node.js-la run pannuvom. Recent Node.js versions-la built-in TypeScript type stripping support irundhalum, adhu full TypeScript compiler replacement illa.',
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
                        text: 'Node.js with TypeScript use panradhoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Type errors early-ah identify panna.',
                            'Large applications maintain panna.',
                            'Better code readability.',
                            'Autocomplete and editor support improve panna.',
                            'Function parameters and return values-ku types define panna.',
                            'Team development easy-ah manage panna.',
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
                        text: 'Normal TypeScript compilation flow: `server.ts` -> TypeScript Compiler (`tsc`) -> `dist/server.js` -> Node.js Runtime.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Setup & execution steps:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Install TypeScript: `pnpm add -D typescript`.',
                            'Create config: `pnpm exec tsc --init` (`tsconfig.json`).',
                            'Write TypeScript code in `src/server.ts`.',
                            'Compile: `pnpm exec tsc` (generates JS output in `dist`).',
                            'Run: `node dist/server.js`.',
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
                            'We use TypeScript with Node.js to build more reliable backend applications.',
                            'TypeScript provides static type checking, interfaces, and better code support.',
                            'We usually compile TypeScript into JavaScript and run it using Node.js.',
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
                            'Node.js backend applications reliable-ah develop panna TypeScript use pannuvom.',
                            'TypeScript type checking, interfaces and better code support provide pannum.',
                            'Usually TypeScript code-ah JavaScript-ah compile panni Node.js-la run pannuvom.',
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
                        text: 'JavaScript-la `add(10, "20")` `"1020"`-nu runtime-la surprise kudukkum; TypeScript-la `(a: number, b: number): number` use pannina compile-time-laye type error catch pannum:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'TypeScript type checking mainly compile-time-la nadakkum.',
                            'Runtime-la automatic type validation nadakkaathu.',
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
                        text: '`tsconfig.json` & `src/server.ts`:',
                    },
                    {
                        type: 'code',
                        text: `{
        "compilerOptions": {
            "target": "ES2022",
            "module": "NodeNext",
            "moduleResolution": "NodeNext",
            "strict": true,
            "outDir": "./dist",
            "rootDir": "./src",
            "esModuleInterop": true,
            "skipLibCheck": true
        }
        }`,
                    },
                    {
                        type: 'code',
                        text: `interface User {
        id: number;
        name: string;
        }

        function getUser(user: User): string {
        return user.name;
        }

        function greet(name: string): string {
        return \`Hello \${name}\`;
        }

        const user: User = {
        id: 1,
        name: "Chandra",
        };

        console.log(getUser(user));
        console.log(greet(user.name));`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `Chandra
        Hello Chandra`,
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
                        text: 'Namma GraphQL Todo App already React + Vite + TypeScript frontend and TypeScript backend use pannirukkom:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`server/index.ts` – HTTP server setup.',
                            'GraphQL resolvers – TypeScript types.',
                            'Prisma – Database models and generated types.',
                            'Environment variables – Configuration validation.',
                        ],
                    },
                    {
                        type: 'code',
                        text: `pnpm server:typecheck`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Namma project-la `tsconfig.server.json` use panni server-side TypeScript code-ah separately typecheck pannirukkom.',
                    },
                ],
            },
        ],
    }),
];
