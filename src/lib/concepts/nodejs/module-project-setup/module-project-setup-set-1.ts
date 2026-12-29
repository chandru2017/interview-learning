import type { IQuestion } from '@/types';

import { createQuestion } from '@/lib/questions/create-question';
import ModuleSystemFlowImg from '@/public/concept/nodejs/commonJS-ES-module.png';

export const nodeModuleProjectSetupConceptSet1: IQuestion[] = [
    createQuestion({
        id: 'node-js-28',
        topicId: 'nodejs',
        title: 'CommonJS vs ES Modules',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Node.js-la code-ah multiple files-ah split panni, one file-la irukkura functions, variables and classes-ah another file-la use panna Module System use pannuvom.',
                            'Node.js-la two main module systems irukku: CommonJS (CJS – traditional Node.js module system) and ES Modules (ESM – JavaScript standard module system).',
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
                        text: 'Module System use panradhoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Code-ah separate files-la organize panna.',
                            'Functions and classes-ah reuse panna.',
                            'Code duplication avoid panna.',
                            'Large application-ah maintain panna easy-ah irukka.',
                            'Different modules-ku responsibilities separate panna.',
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
                        text: 'CommonJS (`require` / `module.exports`) and ES Modules (`import` / `export`) flow indha diagram-la paarpom.',
                    },
                    {
                        type: 'image',
                        url: ModuleSystemFlowImg,
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Important differences',
                            toolA: 'Feature',
                            toolB: 'CommonJS',
                            toolC: 'ES Modules',
                            comparison: [
                                {
                                    toolA: 'Import',
                                    toolB: 'require()',
                                    toolC: 'import',
                                },
                                {
                                    toolA: 'Export',
                                    toolB: 'module.exports',
                                    toolC: 'export',
                                },
                                {
                                    toolA: 'Loading',
                                    toolB: 'Synchronous require',
                                    toolC: 'Static imports',
                                },
                                {
                                    toolA: 'Dynamic loading',
                                    toolB: 'require() inside code',
                                    toolC: 'import()',
                                },
                                {
                                    toolA: 'Standard',
                                    toolB: 'Node.js traditional system',
                                    toolC: 'JavaScript standard',
                                },
                                {
                                    toolA: 'File extension',
                                    toolB: '.cjs',
                                    toolC: '.mjs',
                                },
                            ],
                        },
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'How to configure in Node.js?',
                    },
                    {
                        type: 'paragraph',
                        text: 'CommonJS - Package.json',
                    },
                    {
                        type: 'code',
                        text: `{
                            "type": "commonjs"
                        }`,
                    },
                    {
                        type: 'paragraph',
                        text: 'ES Modules – package.json',
                    },
                    {
                        type: 'code',
                        text: `{
                           "type": "module"
                        }`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`.cjs` always CommonJS.',
                            '`.mjs` always ES Modules.',
                            '`.js` behavior depends on package configuration and Node.js module detection rules.',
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
                            'CommonJS and ES Modules are two module systems in Node.js.',
                            'CommonJS uses require and module.exports, while ES Modules use import and export.',
                            'ES Modules follow the JavaScript standard and are commonly used in modern applications.',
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
                            'CommonJS and ES Modules rendu module systems in Node.js.',
                            'CommonJS-la `require` and `module.exports` use pannuvom; ES Modules-la `import` and `export` use pannuvom.',
                            'Modern applications-la ES Modules commonly use pannuvom.',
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
                        text: 'Oru real-world example eduthukkalam. Namma Todo application-la:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`todo.js` – Todo-related functions.',
                            '`user.js` – User-related functions.',
                            '`database.js` – Database connection.',
                            '`server.js` – Server setup.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Ellathayum single file-la write panna maintain panna difficult-ah irukkum. Ovvoru file-layum required functions export panni, thevaiyana file-la CommonJS (`require()`) or ESM (`import`) use panni import pannuvom.',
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
                        text: 'CommonJS (`math.js` & `app.js`):',
                    },
                    {
                        type: 'code',
                        text: `// math.js
        const add = (a, b) => {
        return a + b;
        };

        module.exports = { add };

        // app.js
        const { add } = require("./math");

        console.log(add(10, 20));`,
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'ES Modules (`math.js` & `app.js`):',
                    },
                    {
                        type: 'code',
                        text: `// math.js
        export const add = (a, b) => {
        return a + b;
        };

        // app.js
        import { add } from "./math.js";

        console.log(add(10, 20));`,
                    },
                ],
            },
            {
                label: '3',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Default Export & Named Export in ES Modules (`user.js` & `app.js`):',
                    },
                    {
                        type: 'code',
                        text: `// user.js
        export const userName = "Chandra";

        export default function getUser() {
        return userName;
        }

        // app.js
        import getUser, { userName } from "./user.js";

        console.log(getUser());
        console.log(userName);`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `Chandra
        Chandra`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`export default` – Oru module-ku default export (any name on import).',
                            '`export` – Named exports (exact name or alias on import).',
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
                        text: 'Namma GraphQL Todo App-la `server/index.ts` file-la ES Modules-style import syntax use pannirukkom:',
                    },
                    {
                        type: 'code',
                        text: `import { createServer } from "node:http";
        import { createYoga } from "graphql-yoga";`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Idhanala different packages and modules-ah separate-ah import panni application organize pannalam.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-29',
        topicId: 'nodejs',
        title: 'require vs import in Node.js',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Node.js-la oru file-la irukkura functions, variables, classes-ah innoru file-la use panna `require()` or `import` use pannuvom.',
                            '`require()` – CommonJS module system.',
                            '`import` – ES Modules system.',
                            'Rendume modules-ah load panna use aagum.',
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
                        text: '`require()` and `import` use panradhoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Code-ah multiple files-la organize panna.',
                            'Reusable functions-ah share panna.',
                            'Code duplication avoid panna.',
                            'Application maintain panna easy-ah irukka.',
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
                        text: 'CommonJS (`math.js` & `app.js`):',
                    },
                    {
                        type: 'code',
                        text: `// math.js
                            const add = (a, b) => {
                            return a + b;
                            };

                            module.exports = { add };

                            // app.js
                            const { add } = require("./math");

                            console.log(add(10, 20));`,
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'ES Modules (`math.js` & `app.js`):',
                    },
                    {
                        type: 'code',
                        text: `// math.js
                            export const add = (a, b) => {
                            return a + b;
                            };

                            // app.js
                            import { add } from "./math.js";

                            console.log(add(10, 20));`,
                    },
                ],
            },
            {
                label: '3',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Important Differences',
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'require() vs import',
                            toolA: 'require()',
                            toolB: 'import',
                            comparison: [
                                {
                                    toolA: 'CommonJS',
                                    toolB: 'ES Modules',
                                },
                                {
                                    toolA: 'Can load modules dynamically',
                                    toolB: 'Static imports are resolved before normal module execution',
                                },
                                {
                                    toolA: 'CommonJS module system',
                                    toolB: 'JavaScript standard module system',
                                },
                                {
                                    toolA: 'module.exports',
                                    toolB: 'export',
                                },
                                {
                                    toolA: 'const fs = require("node:fs")',
                                    toolB: 'import fs from "node:fs"',
                                },
                            ],
                        },
                    },
                    {
                        type: 'paragraph',
                        text: 'import() dynamic import is also available in both module systems.',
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
                            'Require and import are used to load modules in Node.js.',
                            'Require belongs to CommonJS, while import belongs to ES Modules.',
                            'In modern projects, I generally prefer ES Modules because it follows the JavaScript standard.',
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
                            'Require and import rendu methods-um modules load panna use pannuvom.',
                            'Require CommonJS-la use pannuvom, import ES Modules-la use pannuvom.',
                            'Modern projects-la ES Modules prefer pannalam.',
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
                        text: 'Suppose namma project-la `database.js` file-la database connection function irukku; adha `server.js`-la use pannanum:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'CommonJS use pannina `require()` use pannuvom (synchronous module loading model).',
                            'ES Modules use pannina `import` use pannuvom (static syntax-la module dependencies declare pannuvom).',
                            'Dynamic loading thevai na `import()` use pannalam.',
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
                        text: 'CommonJS (`math.js` & `app.js`):',
                    },
                    {
                        type: 'code',
                        text: `// math.js
        const add = (a, b) => a + b;

        module.exports = { add };

        // app.js
        const { add } = require("./math");

        console.log(add(10, 20));`,
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'ES Modules (`math.js` & `app.js`):',
                    },
                    {
                        type: 'code',
                        text: `// math.js
        export const add = (a, b) => a + b;

        // app.js
        import { add } from "./math.js";

        console.log(add(10, 20));`,
                    },
                ],
            },
            {
                label: '3',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'User module example (`user.js` & `app.js`):',
                    },
                    {
                        type: 'code',
                        text: `// CommonJS - user.js
        const getUser = () => {
        return "Chandra";
        };

        module.exports = { getUser };

        // CommonJS - app.js
        const { getUser } = require("./user");
        console.log(getUser());

        // ES Modules - user.js
        export const getUser = () => {
        return "Chandra";
        };

        // ES Modules - app.js
        import { getUser } from "./user.js";
        console.log(getUser());`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `Chandra`,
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
                        text: 'Namma GraphQL Todo App-la TypeScript use pannirukkom; `import` use panni built-in module and GraphQL Yoga package load pannuvom:',
                    },
                    {
                        type: 'code',
                        text: `import { createServer } from "node:http";
        import { createYoga } from "graphql-yoga";`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Idhu ES Modules-style import syntax.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-30',
        topicId: 'nodejs',
        title: 'package.json in Node.js',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            '`package.json` என்பது Node.js project-oda main configuration file.',
                            'Idhula project information, dependencies, scripts, version details and module configuration store pannuvom;',
                            'simple-ah sollanumna namma Node.js project-oda configuration and dependency management file.',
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
                        text: '`package.json` use panradhoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Project name and version maintain panna.',
                            'Required packages list maintain panna.',
                            'Application scripts define panna.',
                            'CommonJS or ES Modules configure panna.',
                            'Project setup and sharing easy-ah panna.',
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
                        text: 'Oru Node.js project create pannumbodhu `npm init -y` command `package.json` file create pannum.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Example',
                    },
                    {
                        type: 'code',
                        text: `{
                            "name": "todo-app",
                            "version": "1.0.0",
                            "description": "Node.js Todo Application",
                            "main": "index.js",
                            "type": "module",
                            "scripts": {
                                "start": "node index.js",
                                "dev": "node --watch index.js"
                            },
                            "dependencies": {
                                "express": "^5.0.0"
                            },
                            "devDependencies": {
                                "typescript": "^5.0.0"
                            }
                        }`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Important fields:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`name` – Project name.',
                            '`version` – Project version.',
                            '`main` – Package entry point.',
                            '`type` – Module system configuration.',
                            '`scripts` – Commands define panna (`npm run dev`, `npm start` where `run` is optional).',
                            '`dependencies` – Production packages.',
                            '`devDependencies` – Development packages.',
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
                            'Package.json is the main configuration file in a Node.js project.',
                            'It stores project details, dependencies, scripts, and module configuration.',
                            'We use it to manage packages and run project commands easily.',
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
                            'Package.json Node.js project-oda main configuration file.',
                            'Idhula project details, dependencies, scripts and module configuration maintain pannuvom.',
                            'Packages manage panna and commands run panna use aagum.',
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
                        text: 'Namma GraphQL Todo App-ah example-ah eduthukkalam. React, Apollo Client, GraphQL Yoga, Prisma madhiri multiple packages details `package.json`-la maintain pannuvom:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Application start panna script.',
                            'Development server run panna script.',
                            'Build panna script.',
                            'TypeScript and other packages dependencies.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Ippadi ella project configuration-um ore file-la maintain pannalam.',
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
                        text: 'Sample `package.json`:',
                    },
                    {
                        type: 'code',
                        text: `{
        "name": "todo-app",
        "version": "1.0.0",
        "description": "Node.js Todo Application",
        "main": "index.js",
        "type": "module",
        "scripts": {
            "start": "node index.js",
            "dev": "node --watch index.js"
        },
        "dependencies": {
            "express": "^5.0.0"
        },
        "devDependencies": {
            "typescript": "^5.0.0"
        }
        }`,
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Basic project setup (`mkdir node-learning`, `cd node-learning`, `npm init -y`, `index.js`, `npm start`):',
                    },
                    {
                        type: 'code',
                        text: `// index.js
        console.log("Hello Node.js");

        // package.json scripts
        {
        "scripts": {
            "start": "node index.js"
        }
        }

        // Output after npm start
        Hello Node.js`,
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
                        text: 'Namma GraphQL Todo App-la `package.json` use panni commands define pannirukkom:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`dev` – Frontend development server.',
                            '`server:dev` – Backend server.',
                            '`build` – Production build.',
                            '`typecheck` – TypeScript checking.',
                            '`lint` – ESLint validation.',
                            '`test` – Vitest execution.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Developer terminal-la full command type pannaama, simple-ah `pnpm build` or `pnpm lint` execute pannalam.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-31',
        topicId: 'nodejs',
        title: 'npm vs pnpm',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            '`npm` and `pnpm` rendu package managers; Node.js project-la external libraries and packages install panna, update panna, remove panna package managers use pannuvom.',
                            '`npm` – Node.js-oda default package manager. `pnpm` – Fast and disk-space efficient package manager (e.g., React, Express, TypeScript, GraphQL Yoga install panna use pannalam).',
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
                        text: 'Package managers use panradhoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Required packages install panna.',
                            'Package versions manage panna.',
                            'Dependencies update and remove panna.',
                            'Project setup easy-ah panna.',
                            'Team members same dependency versions use panna.',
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
                        text: '**npm commands**',
                    },
                    {
                        type: 'code',
                        text: `npm init -y
                        npm install express
                        npm install
                        npm uninstall express
                        npm run dev`,
                    },
                    {
                        type: 'paragraph',
                        text: '**pnpm commands**',
                    },
                    {
                        type: 'code',
                        text: `pnpm init
                            pnpm add express
                            pnpm install
                            pnpm remove express
                            pnpm dev`,
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Main differences',
                            toolA: 'Feature',
                            toolB: 'npm',
                            toolC: 'pnpm',
                            comparison: [
                                {
                                    toolA: 'Package installation',
                                    toolB: 'Yes',
                                    toolC: 'Yes',
                                },
                                {
                                    toolA: 'Lock file',
                                    toolB: 'package-lock.json',
                                    toolC: 'pnpm-lock.yaml',
                                },
                                {
                                    toolA: 'Disk usage',
                                    toolB: 'Can duplicate package files across projects',
                                    toolC: 'Uses shared content-addressable store',
                                },
                                {
                                    toolA: 'Installation',
                                    toolB: 'Standard',
                                    toolC: 'Often faster, depending on project',
                                },
                                {
                                    toolA: 'Strict dependency access',
                                    toolB: 'Traditional node_modules layout',
                                    toolC: 'More strict dependency layout by default',
                                },
                                {
                                    toolA: 'Workspace support',
                                    toolB: 'Yes',
                                    toolC: 'Yes',
                                },
                            ],
                        },
                    },
                    {
                        type: 'paragraph',
                        text: '**How pnpm saves disk space:**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'pnpm packages-ah shared content-addressable store-la maintain pannum.',
                            'Different projects same package version use pannina, package files-ah duplicate-ah store pannaama hard links and symlinks use panni project node_modules-la expose pannum.',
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
                            'npm and pnpm are package managers used to install and manage Node.js dependencies.',
                            'npm is the default package manager, while pnpm uses a shared package store to save disk space.',
                            'I have used pnpm in my GraphQL Todo project.',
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
                            'npm and pnpm rendu package managers; Node.js project-la packages install and manage panna use pannuvom.',
                            'npm default package manager; pnpm shared package store use panni disk space save pannum.',
                            'Namma GraphQL Todo project-la pnpm use pannirukkom.',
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
                        text: 'Simple-ah sollanumna, React, Apollo Client, GraphQL Yoga, Prisma madhiri packages-ah manually download panna thevai illa; `npm install` or `pnpm install` use pannina automatic-ah install aagum. `pnpm` main advantages:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Disk space efficient-ah use pannum.',
                            'Shared package store maintain pannum.',
                            'Dependency management clear-ah irukkum.',
                            'Workspace support irukku.',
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
                        text: 'Using `npm`:',
                    },
                    {
                        type: 'code',
                        text: `npm init -y
        npm install express
        npm install
        npm uninstall express
        npm run dev`,
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Using `pnpm`:',
                    },
                    {
                        type: 'code',
                        text: `pnpm init
        pnpm add express
        pnpm install
        pnpm remove express
        pnpm dev`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Package install aana `package.json`-la dependency add aagum.',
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
                        text: 'Namma GraphQL Todo App-la dependency management and scripts execution-ku `pnpm` use pannirukkom:',
                    },
                    {
                        type: 'code',
                        text: `pnpm install
        pnpm dev
        pnpm server:dev
        pnpm build
        pnpm check`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`pnpm install` – Project dependencies install pannum.',
                            '`pnpm dev` – Frontend development server start pannum.',
                            '`pnpm server:dev` – Backend server start pannum.',
                            '`pnpm build` – Production build create pannum.',
                            '`pnpm check` – Typecheck, lint and format checks run pannum.',
                        ],
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-32',
        topicId: 'nodejs',
        title: 'Dependencies vs DevDependencies',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Node.js project-la namma install panra packages-ah mainly rendu categories-ah divide pannuvom:',
                            'Dependencies – Application run aagurathukku required packages (e.g., Express).',
                            'DevDependencies – Development and testing purpose-ku required packages (e.g., TypeScript, ESLint, Vitest).',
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
                        text: '`dependencies` and `devDependencies` separate panradhoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Production-ku thevaiyana packages mattum identify panna.',
                            'Development tools-ah separate-ah maintain panna.',
                            'Deployment size and installation time optimize panna.',
                            'Project dependencies organize panna.',
                            'Team members-ku project setup easy-ah irukka.',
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
                        text: '`package.json`-la `dependencies` and `devDependencies` separate-ah maintain pannuvom.',
                    },
                    {
                        type: 'paragraph',
                        text: '**dependencies** (Application runtime-ku required)',
                    },
                    {
                        type: 'sub-items',
                        items: ['express', 'graphql-yoga', '@prisma/clent'],
                    },
                    {
                        type: 'paragraph',
                        text: '**devDependencies** (Development and testing tools)',
                    },
                    {
                        type: 'sub-items',
                        items: ['typescript', 'eslint', 'vitest'],
                    },
                    {
                        type: 'paragraph',
                        text: 'How to install:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Dependencies install panna: `pnpm add express` or `npm install express`.',
                            'DevDependencies install panna: `pnpm add -D typescript` or `npm install -D typescript`.',
                            'Production installation: `pnpm install --prod` (production dependencies mattum install pannum; devDependencies install pannaathu).',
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
                            'Dependencies are packages required to run the application.',
                            'DevDependencies are mainly used during development, testing, and building.',
                            'We separate them to manage production and development packages properly.',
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
                            'Dependencies application run aagurathukku required packages.',
                            'DevDependencies development, testing and build process-ku use aagura packages.',
                            'Ippadi separate pannina production and development packages-ah easy-ah manage pannalam.',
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
                        text: 'Simple-ah sollanumna, namma application run aaganumna sila packages compulsory-ah thevai padum (e.g., `graphql-yoga`). Aana development time-la TypeScript checking, ESLint validation, Vitest testing madhiri tools use pannuvom:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Application run panna thevaiyana packages → `dependencies`.',
                            'Development time-la mattum thevaiyana tools → `devDependencies`.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Important: Ella build tools-um `devDependencies`-la irukkalam. Aana production deployment build step-la andha tools thevai pattal, build environment-la `devDependencies` install aaganum.',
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
                        text: `# Runtime package
        pnpm add express

        # Development package
        pnpm add -D typescript`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Result in `package.json`:',
                    },
                    {
                        type: 'code',
                        text: `{
        "dependencies": {
            "express": "^5.0.0"
        },
        "devDependencies": {
            "typescript": "^5.0.0"
        }
        }`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Express application run panna use aagum.',
                            'TypeScript development and build process-ku use aagum.',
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
                        text: 'Namma GraphQL Todo App-la runtime packages and development tools-ah separate-ah manage pannirukkom:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Dependencies: React, Apollo Client, GraphQL Yoga, Prisma, Redux Toolkit.',
                            'DevDependencies: TypeScript, Vitest, ESLint, Prettier, Husky, Commitlint.',
                        ],
                    },
                ],
            },
        ],
    }),
];
