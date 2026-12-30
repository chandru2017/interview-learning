import type { IQuestion } from '@/types';

import { createQuestion } from '@/lib/questions/create-question';
import ExpressFlowImg from '@/public/concept/nodejs/express-js/express-js-flow.png';
import ServerFlow from '@/public/concept/nodejs/express-js/server-flow.png';

export const expressJSConceptSet1: IQuestion[] = [
    createQuestion({
        id: 'node-js-35',
        topicId: 'nodejs',
        title: 'What is Express.js?',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Express.js enpathu Node.js-ku mela build seitha oru web application framework.',
                            'backend development easy-ah panna help pannum.',
                            'Node.js use panni server create pannalam, aana routing, request/response handling, middleware madhiri common functionalities-ah Express.js simple methods moolama provide pannuthu.',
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
                        text: 'Express.js use panradhukku main reasons:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**Easy Routing** – Different API endpoints create pannalam.',
                            '**Request Handling** – Client request-ah easily handle pannalam.',
                            '**Response Handling** – Client-ku response send pannalam.',
                            '**Middleware** – Authentication, logging, validation madhiri operations handle pannalam.',
                            '**REST API** – Backend REST APIs easy-ah develop pannalam.',
                            '**Error Handling** – Centralized error handling implement pannalam.',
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
                        url: ExpressFlowImg,
                    },
                    {
                        type: 'paragraph',
                        text: '**Simple ah sollanumna:**',
                    },
                    {
                        type: 'paragraph',
                        text: 'Client API request send pannum → Express receive pannum → Middleware process pannum → Route handler execute aagum → Database-la data fetch/update pannum → Response client-ku send aagum.',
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
                            'Express.js is a lightweight web framework built on top of Node.js.',
                            'It makes backend development easier by providing routing, middleware, and request-response handling.',
                            'We mainly use it to build REST APIs and web applications.',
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
                            'Express.js enpathu Node.js mela build pannina lightweight framework.',
                            'Backend development easy-ah panna routing, middleware, request-response handling madhiri features provide pannuthu.',
                            'Mainly REST APIs and web applications build panna use pannuvom.',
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
                            'Node.js-la built-in HTTP module irukku. Adha use panni namma server create pannalam.',
                            'But application grow aagumbodhu different routes, request validation, authentication, error handling ellame manually manage panradhu konjam difficult-ah irukkum.',
                            'Express.js indha process-ah simple-ah manage panna help pannuthu.',
                            '**Important:** Express.js Node.js-ku replacement illa. Express.js, Node.js mela work aagura framework.',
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
                        text: 'Install (`npm install express`) and basic Express server:',
                    },
                    {
                        type: 'code',
                        text: `import express from "express";

        const app = express();

        app.get("/", (req, res) => {
        res.send("Hello from Express!");
        });

        app.listen(3000, () => {
        console.log("Server running on port 3000");
        });`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Browser-la `http://localhost:3000` open pannina output:',
                    },
                    {
                        type: 'code',
                        text: `Hello from Express!`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`express()` – Express application create pannum.',
                            '`app.get()` – GET route define pannum.',
                            '`req` – Client request information; `res` – Client-ku response send panna.',
                            '`app.listen()` – Server start pannum.',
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
                        text: 'Namma GraphQL Todo project-ah Express.js REST API-ah develop pannina endpoints:',
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Example endpoints',
                            toolA: 'Method',
                            toolB: 'Endpoint',
                            toolC: 'Purpose',
                            comparison: [
                                {
                                    toolA: 'GET',
                                    toolB: '/api/todos',
                                    toolC: 'Get all todos',
                                },
                                {
                                    toolA: 'GET',
                                    toolB: '/api/todos/1',
                                    toolC: 'Get one todo',
                                },
                                {
                                    toolA: 'POST',
                                    toolB: '/api/todos',
                                    toolC: 'Not available',
                                },
                                {
                                    toolA: 'PUT',
                                    toolB: '/api/todos/1',
                                    toolC: 'Update todo',
                                },
                                {
                                    toolA: 'DELETE',
                                    toolB: '/api/todos/1',
                                    toolC: 'Delete todo',
                                },
                            ],
                        },
                    },
                    {
                        type: 'paragraph',
                        text: 'React frontend Axios or Fetch use panni indha APIs call pannum; Express backend request receive panni Prisma use panni PostgreSQL database-oda interact pannum.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-36',
        topicId: 'nodejs',
        title: 'Creating an Express Server',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Express Server create panradhu na, Node.js application-la Express framework use panni oru backend server setup panradhu.',
                            'Indha server frontend-lendhu varra HTTP requests-ah receive panni, appropriate response send pannum.',
                            'Simple-ah sonna, React frontend and backend communicate panna Express server create pannuvom.',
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
                        text: 'Express.js use panradhukku main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Frontend requests receive panna.',
                            'REST API endpoints create panna.',
                            'Database operations handle panna.',
                            'Authentication and authorization implement panna.',
                            'Client-ku JSON responses send panna.',
                            'Backend application run panna.',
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
                        url: ServerFlow,
                    },
                    {
                        type: 'paragraph',
                        text: '**Server create pannumbodhu:**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Express package install pannuvom.',
                            'Express application initialize pannuvom.',
                            'Routes define pannuvom.',
                            'Port configure pannuvom.',
                            '`app.listen()` use panni server start pannuvom.',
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
                            'To create an Express server, first we install Express and initialize the application using `express()`.',
                            'Then we define routes and start the server using `app.listen()` on a specific port.',
                            'The server listens for incoming HTTP requests and sends responses to clients.',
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
                            'Express server create panna first Express package install pannuvom.',
                            '`express()` use panni application initialize pannuvom.',
                            'Routes define pannitu `app.listen()` use panni specific port-la server start pannuvom.',
                        ],
                    },
                ],
            },
        ],
        thanglishExplanation: [
            {
                label: '1',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Step 1 - Project create panni `package.json` generate pannunga:**',
                    },
                    {
                        type: 'code',
                        text: `mkdir express-learning
            cd express-learning
            npm init -y`,
                    },
                    {
                        type: 'paragraph',
                        text: '`npm init -y` use panna package.json automatically create aagum.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Step 2 - Express install pannunga:',
                    },
                    {
                        type: 'code',
                        text: `npm install express`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Step 3 - ES Modules enable panna `package.json`-la `"type": "module"` add pannunga:',
                    },
                    {
                        type: 'paragraph',
                        text: 'Idhu import and export syntax use panna help pannum.',
                    },
                    {
                        type: 'code',
                        text: `{
                            "type": "module"
                        }`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Step 4 - Project structure:',
                    },
                    {
                        type: 'code',
                        text: `express-learning/
                            │
                            ├── node_modules/
                            ├── package.json
                            ├── package-lock.json
                            └── server.js`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Step 5 & 6 - `server.js` create panni basic Express server run pannunga:',
                    },
                    {
                        type: 'code',
                        text: `import express from "express";

                        const app = express();

                        const PORT = 3000;

                        // Create a GET API
                        app.get("/", (req, res) => {
                        res.send("Express Server is Running!");
                        });

                        // Start the server
                        app.listen(PORT, () => {
                        console.log(\`Server running on port \${PORT}\`);
                        });`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Terminal-la `node server.js` run pannina output:',
                    },
                    {
                        type: 'code',
                        text: `Server running on port 3000`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Browser-la `http://localhost:3000` open pannina expected output:',
                    },
                    {
                        type: 'code',
                        text: `Express Server is Running!`,
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Important Express methods',
                            toolA: 'Method',
                            toolB: 'Purpose',
                            comparison: [
                                {
                                    toolA: 'express()',
                                    toolB: 'Create Express application',
                                },
                                {
                                    toolA: 'app.get()',
                                    toolB: 'Create GET route',
                                },
                                {
                                    toolA: 'app.listen()',
                                    toolB: 'Start server',
                                },
                                {
                                    toolA: 'res.send()',
                                    toolB: 'Send response',
                                },
                                {
                                    toolA: 'req',
                                    toolB: 'Access request information',
                                },
                                {
                                    toolA: 'res',
                                    toolB: 'Handle response',
                                },
                            ],
                        },
                    },
                    {
                        type: 'paragraph',
                        text: 'Bonus - `package.json`-la start script add panni `npm start` run pannunga:',
                    },
                    {
                        type: 'code',
                        text: `{
                            "scripts": {
                                "start": "node server.js"
                            }
                            }

                            npm start`,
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
                        text: 'Install (`npm install express`) and basic Express server:',
                    },
                    {
                        type: 'code',
                        text: `import express from "express";

                        const app = express();

                        app.get("/", (req, res) => {
                        res.send("Hello from Express!");
                        });

                        app.listen(3000, () => {
                        console.log("Server running on port 3000");
                        });`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Browser-la `http://localhost:3000` open pannina output:',
                    },
                    {
                        type: 'code',
                        text: `Hello from Express!`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`express()` – Express application create pannum.',
                            '`app.get()` – GET route define pannum.',
                            '`req` – Client request information; `res` – Client-ku response send panna.',
                            '`app.listen()` – Server start pannum.',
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
                        text: 'Namma GraphQL Todo project context-la Express use panni REST API backend create panrom nu imagine pannunga.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Project Structure',
                    },
                    {
                        type: 'code',
                        text: `todo-backend/
│
                            ├── src/
                            │   ├── routes/
                            │   │   └── todo.routes.js
                            │   ├── controllers/
                            │   │   └── todo.controller.js
                            │   ├── middleware/
                            │   └── server.js
                            │
                            ├── package.json
                            └── .env`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Server 4000 port-la run aagum.',
                    },
                    {
                        type: 'code',
                        text: `import express from "express";

                        const app = express();

                        const PORT = 4000;

                        app.use(express.json());

                        app.get("/api/todos", (req, res) => {
                        res.json([
                            { id: 1, title: "Learn Node.js" },
                            { id: 2, title: "Learn Express.js" }
                        ]);
                        });

                        app.listen(PORT, () => {
                        console.log("Server running on port 4000");
                        });`,
                    },
                    {
                        type: 'paragraph',
                        text: 'React Frontend',
                    },
                    {
                        type: 'code',
                        text: `const response = await fetch(
                            "http://localhost:4000/api/todos"
                            );

                            const todos = await response.json();`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Ippadi React frontend Express backend kooda communicate pannum.',
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Important: Node.js vs Express Server',
                            toolA: 'Node.js HTTP',
                            toolB: 'Express.js',
                            comparison: [
                                {
                                    toolA: 'Built-in HTTP module',
                                    toolB: 'Built-in HTTP module',
                                },
                                {
                                    toolA: 'More manual code',
                                    toolB: 'Less boilerplate',
                                },
                                {
                                    toolA: 'Manual routing logic',
                                    toolB: 'Easy routing methods',
                                },
                                {
                                    toolA: 'Manual middleware handling',
                                    toolB: 'Built-in middleware support',
                                },
                            ],
                        },
                    },
                    {
                        type: 'paragraph',
                        text: '**One important point:** app.listen() internally Node.js HTTP server functionality-ah use panni server start pannuthu.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-37',
        topicId: 'nodejs',
        title: 'Routing in Express.js',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Routing na, client-lendhu varra request-ah URL and HTTP method based panni correct handler-ku direct panradhu.',
                            'Express.js-la `app.get()`, `app.post()`, `app.put()`, `app.delete()` madhiri methods use panni routes create pannalam.',
                            'Ovvoru URL-kum different functionality define pannalam (example: `/api/todos`, `/api/users`, `/api/products`).',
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
                        text: 'Routing use panradhoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Different API endpoints create panna.',
                            'Different HTTP requests handle panna.',
                            'Application code organize panna.',
                            'Specific functionality-ku correct handler execute panna.',
                            'REST API structure maintain panna.',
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
                        text: '**Request match aagumbodhu:**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'HTTP method check pannum.',
                            'URL path check pannum.',
                            'Matching route find pannum.',
                            'Andha route handler execute pannum.',
                            'Response frontend-ku send pannum.',
                        ],
                    },
                    {
                        type: 'code',
                        text: `Client Request: GET /api/todos
                │
                ▼
        Express Router (Match method + URL)
                │
                ├── GET /api/todos  ──▶ Matched ──▶ GET handler executes ──▶ JSON response
                └── POST /api/users ──▶ Not matched ──▶ Skipped`,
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
                            'Routing in Express.js is used to handle different HTTP requests based on the URL and HTTP method.',
                            'We can create separate routes for different operations like fetching, creating, updating, and deleting data.',
                            'It helps organize backend APIs and keeps code maintainable.',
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
                            'Express.js-la routing na URL and HTTP method based panni different requests-ah handle panradhu.',
                            'Different API operations-ku separate routes create pannalam.',
                            'Idhu backend code-ah properly organize panna help pannum.',
                        ],
                    },
                ],
            },
        ],
        thanglishExplanation: [
            {
                label: '1',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Suppose namma Todo application develop panrom. Frontend-la different actions irukkum:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Todo list view panna.',
                            'New todo create panna.',
                            'Existing todo update panna.',
                            'Todo delete panna.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Indha ovvoru action-kum different API endpoint create pannuvom. Ippadi different routes define panradhu dhaan routing.',
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Todo API Routes',
                            toolA: 'User Action',
                            toolB: 'API Route',
                            comparison: [
                                {
                                    toolA: 'View todos',
                                    toolB: 'GET /api/todos',
                                },
                                {
                                    toolA: 'Create todo',
                                    toolB: 'POST /api/todos',
                                },
                                {
                                    toolA: 'Update todo',
                                    toolB: 'PUT /api/todos/1',
                                },
                                {
                                    toolA: 'Delete todo',
                                    toolB: 'DELETE /api/todos/1',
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
                        text: '**Example 1: Multiple routes create pannradhu**',
                    },
                    {
                        type: 'code',
                        text: `import express from "express";

        const app = express();

        app.get("/", (req, res) => {
        res.send("Home Page");
        });

        app.get("/users", (req, res) => {
        res.send("Users Page");
        });

        app.get("/products", (req, res) => {
        res.send("Products Page");
        });

        app.listen(3000, () => {
        console.log("Server running on port 3000");
        });`,
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Browser Test Results',
                            toolA: 'URL',
                            toolB: 'Response',
                            comparison: [
                                {
                                    toolA: 'localhost:3000/',
                                    toolB: 'Home Page',
                                },
                                {
                                    toolA: 'localhost:3000/users',
                                    toolB: 'Users Page',
                                },
                                {
                                    toolA: 'localhost:3000/products',
                                    toolB: 'Products Page',
                                },
                            ],
                        },
                    },
                    {
                        type: 'paragraph',
                        text: '**Example 2: Using Express Router (`routes/user.routes.js`)**',
                    },
                    {
                        type: 'code',
                        text: `import express from "express";

        const router = express.Router();

        router.get("/", (req, res) => {
        res.json({ message: "Get all users" });
        });

        router.get("/:id", (req, res) => {
        res.json({ message: "Get single user" });
        });

        export default router;`,
                    },
                    {
                        type: 'paragraph',
                        text: '**`server.js`**',
                    },
                    {
                        type: 'code',
                        text: `import express from "express";
        import userRoutes from "./routes/user.routes.js";

        const app = express();

        app.use("/api/users", userRoutes);

        app.listen(3000, () => {
        console.log("Server running on port 3000");
        });`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`express.Router()` – Separate router create pannum.',
                            '`router.get()` – GET route define pannum.',
                            '`app.use()` – Router-ah main application-la register pannum.',
                            '`export default` – Router-ah another file-la use panna help pannum.',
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
                        text: 'Namma Todo application-ku proper routing structure:',
                    },
                    {
                        type: 'code',
                        text: `src/
        │
        ├── routes/
        │   ├── todo.routes.js
        │   ├── user.routes.js
        │   └── auth.routes.js
        │
        ├── controllers/
        │   ├── todo.controller.js
        │   ├── user.controller.js
        │   └── auth.controller.js
        │
        └── server.js`,
                    },
                    {
                        type: 'paragraph',
                        text: '**`todo.routes.js`**',
                    },
                    {
                        type: 'code',
                        text: `import express from "express";

        const router = express.Router();

        router.get("/", getTodos);
        router.post("/", createTodo);
        router.put("/:id", updateTodo);
        router.delete("/:id", deleteTodo);

        export default router;`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Main server registration:**',
                    },
                    {
                        type: 'code',
                        text: `app.use("/api/todos", todoRoutes);`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Ippadi separate route files maintain pannina application scalable-ah irukkum. Controllers-la business logic maintain pannalam.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-38',
        topicId: 'nodejs',
        title: 'HTTP Methods (GET, POST, PUT, PATCH, DELETE)',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'HTTP Methods na, client (React frontend) backend-ku request send pannumbodhu, enna operation perform pannanum nu specify panra methods.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Main-ah 5 HTTP methods use pannuvom: ',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**GET** – Data retrieve panna.',
                            '**POST** – New data create panna.',
                            '**PUT** – Existing data full-ah update panna.',
                            '**PATCH** – Existing data partially update panna.',
                            '**DELETE** – Data delete panna.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Simple-ah sonna, frontend backend-kitta enna action perform pannanum nu HTTP methods moolama communicate pannum.',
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
                        text: 'HTTP methods use panradhoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Different operations identify panna.',
                            'REST API structure maintain panna.',
                            'Frontend and backend communication standardize panna.',
                            'Data create, read, update, delete operations handle panna.',
                            'API behavior predictable-ah maintain panna.',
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
                        text: '**How – Eppadi work aaguthu? (CRUD Operations)**',
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'HTTP Methods & CRUD Mapping',
                            toolA: 'Method',
                            toolB: 'CRUD Operation',
                            comparison: [
                                {
                                    toolA: 'GET',
                                    toolB: 'READ – Existing todos retrieve pannum',
                                },
                                {
                                    toolA: 'POST',
                                    toolB: 'CREATE – New todo create pannum',
                                },
                                {
                                    toolA: 'PUT',
                                    toolB: 'FULL UPDATE – Entire todo update pannum',
                                },
                                {
                                    toolA: 'PATCH',
                                    toolB: 'PARTIAL UPDATE – Specific fields mattum update pannum',
                                },
                                {
                                    toolA: 'DELETE',
                                    toolB: 'DELETE – Todo delete pannum',
                                },
                            ],
                        },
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
                            'HTTP methods define what operation we want to perform on the server.',
                            'GET is used to fetch data, POST to create data, PUT to update the entire resource, PATCH to update specific fields, and DELETE to remove data.',
                            'We use these methods to build REST APIs.',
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
                            'HTTP methods backend-la enna operation perform pannanum nu specify pannum.',
                            'GET data fetch panna, POST create panna, PUT full update panna, PATCH partial update panna, DELETE remove panna use pannuvom.',
                        ],
                    },
                ],
            },
        ],
        thanglishExplanation: [
            {
                label: '1',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Ippo ovvoru method-um detail-ah paakalam:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '**GET – Retrieve Data:** Backend-lendhu existing data fetch panna (`GET /api/todos`). Normally server data-va modify panna koodadhu.',
                            '**POST – Create Data:** New record create panna (`POST /api/todos`). Request body-la new todo data anuppuvom.',
                            '**PUT – Full Update:** Existing resource-ah full-ah update panna (`PUT /api/todos/1`). Complete representation send pannuvom.',
                            '**PATCH – Partial Update:** Specific field mattum update panna (`PATCH /api/todos/1`). Example: `completed` mattum update aagum, `title` change aagadhu.',
                            '**DELETE – Remove Data:** Existing record delete panna (`DELETE /api/todos/1`). ID 1 todo remove aagum.',
                        ],
                    },
                    {
                        type: 'code',
                        text: `// GET /api/todos response
        [
        { "id": 1, "title": "Learn Node.js", "completed": false }
        ]

        // POST /api/todos body
        { "title": "Learn Express.js", "completed": false }

        // PUT /api/todos/1 body (full)
        { "title": "Learn Express.js", "completed": true }

        // PATCH /api/todos/1 body (partial)
        { "completed": true }`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Idempotency:** Same request-ah multiple times send pannalum final server state same-ah irundha adhu idempotent. `GET`, `PUT`, `DELETE` – Idempotent; `POST` – Generally not idempotent; `PATCH` – Depends on implementation.',
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'PUT vs PATCH (Interview Differences)',
                            toolA: 'Feature',
                            toolB: 'PUT vs PATCH',
                            comparison: [
                                {
                                    toolA: 'Purpose',
                                    toolB: 'PUT: Full resource update | PATCH: Partial resource update',
                                },
                                {
                                    toolA: 'Data',
                                    toolB: 'PUT: Complete representation | PATCH: Selected fields',
                                },
                                {
                                    toolA: 'Example',
                                    toolB: 'PUT: Update entire profile | PATCH: Update only username',
                                },
                                {
                                    toolA: 'Idempotent',
                                    toolB: 'PUT: Yes | PATCH: Not guaranteed',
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
                        text: 'Express.js-la 5 HTTP methods-um implement panra learning example:',
                    },
                    {
                        type: 'code',
                        text: `import express from "express";

        const app = express();
        app.use(express.json());

        let todos = [
        { id: 1, title: "Learn Node.js", completed: false },
        ];

        // GET
        app.get("/api/todos", (req, res) => {
        res.json(todos);
        });

        // POST
        app.post("/api/todos", (req, res) => {
        const newTodo = { id: Date.now(), ...req.body };
        todos.push(newTodo);
        res.status(201).json(newTodo);
        });

        // PUT
        app.put("/api/todos/:id", (req, res) => {
        const id = Number(req.params.id);
        todos = todos.map((todo) =>
            todo.id === id ? { id, ...req.body } : todo
        );
        res.json({ message: "Todo updated" });
        });

        // PATCH
        app.patch("/api/todos/:id", (req, res) => {
        const id = Number(req.params.id);
        todos = todos.map((todo) =>
            todo.id === id ? { ...todo, ...req.body } : todo
        );
        res.json({ message: "Todo partially updated" });
        });

        // DELETE
        app.delete("/api/todos/:id", (req, res) => {
        const id = Number(req.params.id);
        todos = todos.filter((todo) => todo.id !== id);
        res.json({ message: "Todo deleted" });
        });

        app.listen(3000, () => {
        console.log("Server running on port 3000");
        });`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Note: Idhu learning example. Production-la ID validation, missing-record handling, input validation, and DB persistence add pannanum. Postman / Thunder Client-la `localhost:3000/api/todos` (and `/:id`) test pannalam.',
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
                        text: 'GraphQL Todo project-la irukkura same CRUD operations-ah REST + Prisma context-la mapping:',
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'REST API + Prisma Mapping',
                            toolA: 'Operation / Method',
                            toolB: 'Backend Action',
                            comparison: [
                                {
                                    toolA: 'View all todos (GET)',
                                    toolB: 'Prisma findMany()',
                                },
                                {
                                    toolA: 'Create todo (POST)',
                                    toolB: 'Prisma create()',
                                },
                                {
                                    toolA: 'Replace todo (PUT)',
                                    toolB: 'Prisma update() with full data',
                                },
                                {
                                    toolA: 'Update status (PATCH)',
                                    toolB: 'Prisma update() with selected field',
                                },
                                {
                                    toolA: 'Delete todo (DELETE)',
                                    toolB: 'Prisma delete()',
                                },
                            ],
                        },
                    },
                    {
                        type: 'code',
                        text: `await fetch("/api/todos/1", {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            completed: true,
        }),
        });`,
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**What is Idempotency?**',
                    },
                    {
                        type: 'paragraph',
                        text: 'Same request-ah multiple times send pannalum final server state same-ah irundha adhu idempotent.',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'GET – Idempotent.',
                            'PUT – Idempotent.',
                            'DELETE – Idempotent.',
                            'POST – Generally not idempotent.',
                            'PATCH – Depends on implementation.',
                        ],
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-39',
        topicId: 'nodejs',
        title: 'Request and Response (req and res)',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Express.js-la **Request and Response** na frontend and backend communicate panradhukku use aagura two important objects.',
                            '**Request (req)**: Client backend-ku send panra information.',
                            '**Response (res)**: Backend client-ku return panra information.',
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
                        text: 'Request and Response use panradhoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Client-lendhu data receive panna.',
                            'URL parameters access panna.',
                            'Query parameters access panna.',
                            'Request body-la irukkura data access panna.',
                            'HTTP status codes send panna.',
                            'JSON or text response return panna.',
                            'Error messages frontend-ku send panna.',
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
                        type: 'code',
                        text: `React Frontend
        │
        ├── Sends API Request (URL, Headers, Params, Body)
        ▼
        Express Route Handler  ──▶  req (receives client info)
        │                             │
        │                             ▼
        │                      Processes request
        │                             │
        ▼                             ▼
        res (status, JSON, error)  ──▶  React Frontend (Receives API Response)`,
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
                            'In Express.js, `req` and `res` are request and response objects.',
                            'The `req` object contains information sent by the client, and the `res` object is used to send a response back to the client.',
                            'We use them to handle API requests and return data or status codes.',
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
                            'Express.js-la `req` and `res` rendu important objects.',
                            '`req` use panni frontend-lendhu varra data access pannuvom.',
                            '`res` use panni frontend-ku response, JSON data and status codes send pannuvom.',
                        ],
                    },
                ],
            },
        ],
        thanglishExplanation: [
            {
                label: '1',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Ippo `req` and `res`-la important properties, methods, and status codes paakalam:',
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Request Object (req)',
                            toolA: 'Property',
                            toolB: 'Purpose',
                            comparison: [
                                {
                                    toolA: 'req.params',
                                    toolB: 'URL route parameters',
                                },
                                {
                                    toolA: 'req.query',
                                    toolB: 'Query string values',
                                },
                                {
                                    toolA: 'req.body',
                                    toolB: 'Request body data',
                                },
                                {
                                    toolA: 'req.headers',
                                    toolB: 'Request headers',
                                },
                                {
                                    toolA: 'req.method',
                                    toolB: 'HTTP method',
                                },
                                {
                                    toolA: 'req.url',
                                    toolB: 'Requested URL',
                                },
                            ],
                        },
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Response Object (res)',
                            toolA: 'Method',
                            toolB: 'Purpose',
                            comparison: [
                                {
                                    toolA: 'res.send()',
                                    toolB: 'Text or other response send panna',
                                },
                                {
                                    toolA: 'res.json()',
                                    toolB: 'JSON response send panna',
                                },
                                {
                                    toolA: 'res.status()',
                                    toolB: 'HTTP status code set panna',
                                },
                                {
                                    toolA: 'res.end()',
                                    toolB: 'Response finish panna',
                                },
                                {
                                    toolA: 'res.set()',
                                    toolB: 'Response headers set panna',
                                },
                            ],
                        },
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Important HTTP Status Codes',
                            toolA: 'Status',
                            toolB: 'Meaning',
                            comparison: [
                                { toolA: '200', toolB: 'OK' },
                                { toolA: '201', toolB: 'Created' },
                                { toolA: '204', toolB: 'No Content' },
                                { toolA: '400', toolB: 'Bad Request' },
                                { toolA: '401', toolB: 'Unauthorized' },
                                { toolA: '403', toolB: 'Forbidden' },
                                { toolA: '404', toolB: 'Not Found' },
                                { toolA: '500', toolB: 'Internal Server Error' },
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
                        text: '**Example 1: Using req and res**',
                    },
                    {
                        type: 'code',
                        text: `import express from "express";

        const app = express();

        app.get("/users", (req, res) => {
        console.log(req.method); // GET
        console.log(req.url);    // /users

        res.send("Users fetched successfully");
        });

        app.listen(3000);`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Example 2: Returning JSON response**',
                    },
                    {
                        type: 'code',
                        text: `app.get("/api/users", (req, res) => {
        const users = [
            { id: 1, name: "Arun" },
            { id: 2, name: "Kumar" },
        ];

        res.status(200).json({
            success: true,
            data: users,
        });
        });`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Example 3: Handling error response (404)**',
                    },
                    {
                        type: 'code',
                        text: `app.get("/api/user", (req, res) => {
        const user = null;

        if (!user) {
            return res.status(404).json({
            success: false,
            message: "User not found",
            });
        }

        res.json(user);
        });`,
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
                        text: 'Todo application-la React frontend + Express + Prisma fetch flow:',
                    },
                    {
                        type: 'code',
                        text: `// Frontend – React
        const response = await fetch("/api/todos");
        const result = await response.json();
        console.log(result.data);

        // Backend – Express
        app.get("/api/todos", async (req, res) => {
        try {
            const todos = await prisma.todo.findMany();

            return res.status(200).json({
            success: true,
            data: todos,
            });
        } catch (error) {
            return res.status(500).json({
            success: false,
            message: "Failed to fetch todos",
            });
        }
        });`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            'React frontend GET request send pannum.',
                            'Express backend request receive pannum.',
                            'Prisma database-lendhu todos fetch pannum.',
                            '`res.status(200).json()` use panni data return pannum.',
                            'React response receive panni UI-la display pannum.',
                        ],
                    },
                ],
            },
        ],
    }),
];
