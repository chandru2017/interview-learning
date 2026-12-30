import type { IQuestion } from '@/types';

import { createQuestion } from '@/lib/questions/create-question';

export const expressJSConceptSet2: IQuestion[] = [
    createQuestion({
        id: 'node-js-40',
        topicId: 'nodejs',
        title: 'Route Parameters (req.params)',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Route Parameters na URL-la dynamic values pass panni, backend-la andha values-ah access panradhu.',
                            'Express.js-la `:id` madhiri colon (`:`) use panni dynamic route parameter define pannuvom, and `req.params` use panni access pannalam.',
                            'Simple-ah sonna, specific user or todo details fetch panna Route Parameters use pannuvom (example: `GET /api/users/101` → `req.params.id` is `"101"`).',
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
                        text: 'Route Parameters use panradhoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Specific user details fetch panna.',
                            'Specific todo update panna.',
                            'Specific product delete panna.',
                            'Dynamic API URLs create panna.',
                            'URL based-ah unique resource identify panna (`/api/users/101`, `/api/users/102`, `/api/users/103`).',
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
                        text: `Client Request: GET /api/todos/25
                │
                ▼
        Express Route: /api/todos/:id
                │
                ▼
        req.params.id = "25" (Dynamic value extracted)
                │
                ▼
        Backend Processing (Fetch todo with ID 25)
                │
                ▼
        Response (Return specific todo details)`,
                    },
                    {
                        type: 'code',
                        text: `app.get("/api/todos/:id", (req, res) => {
        console.log(req.params.id);
        });`,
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
                            'Route parameters are used to pass dynamic values through the URL.',
                            'In Express.js, we define them using a colon, like :id, and access them using req.params.',
                            'We commonly use them to fetch, update, or delete specific resources.',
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
                            'Route Parameters na URL-la dynamic values pass panradhu.',
                            'Express.js-la :id use panni define pannuvom, backend-la req.params use panni access pannuvom.',
                            'Specific user or todo details fetch, update, delete panna use aagum.',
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
                        text: 'Single, multiple, and number-converted route parameter examples:',
                    },
                    {
                        type: 'code',
                        text: `// 1. Single Route Parameter (default string)
        app.get("/users/:id", (req, res) => {
        const userId = req.params.id;
        res.json({ message: "User details", id: userId }); // "101"
        });

        // 2. Multiple Route Parameters
        app.get("/users/:userId/posts/:postId", (req, res) => {
        const { userId, postId } = req.params;
        res.json({ userId, postId }); // "10", "50"
        });

        // 3. Convert Parameter to Number
        app.get("/todos/:id", (req, res) => {
        const todoId = Number(req.params.id);
        res.json({ id: todoId, type: typeof todoId });
        });`,
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Route Parameters vs Query Parameters',
                            toolA: 'Feature',
                            toolB: 'Route Params vs Query Params',
                            comparison: [
                                {
                                    toolA: 'Purpose',
                                    toolB: 'Route: Resource identify panna | Query: Filter / Search / Sort panna',
                                },
                                {
                                    toolA: 'Access',
                                    toolB: 'Route: req.params | Query: req.query',
                                },
                                {
                                    toolA: 'Example',
                                    toolB: 'Route: /todos/10 | Query: /todos?status=completed',
                                },
                                {
                                    toolA: 'Usage',
                                    toolB: 'Route: Resource-specific | Query: Optional filters',
                                },
                            ],
                        },
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Route parameter define panna `:` use pannuvom; access panna `req.params`.',
                            'Parameter values default-ah strings-ah varum.',
                            'Multiple route parameters support pannum.',
                            'Invalid IDs validate pannanum; resource not found na `404` return pannalam.',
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
                        text: 'Todo API-la validation (`400`) and not-found (`404`) kooda route parameter example:',
                    },
                    {
                        type: 'code',
                        text: `import express from "express";

        const app = express();

        const todos = [
        { id: 1, title: "Learn Node.js" },
        { id: 2, title: "Learn Express.js" },
        { id: 3, title: "Learn React.js" },
        ];

        app.get("/api/todos/:id", (req, res) => {
        const todoId = Number(req.params.id);

        if (!Number.isInteger(todoId) || todoId <= 0) {
            return res.status(400).json({
            message: "Invalid todo ID",
            });
        }

        const todo = todos.find((item) => item.id === todoId);

        if (!todo) {
            return res.status(404).json({
            message: "Todo not found",
            });
        }

        res.status(200).json({
            success: true,
            data: todo,
        });
        });

        app.listen(3000, () => {
        console.log("Server running on port 3000");
        });`,
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Test URLs & Expected Results',
                            toolA: 'URL',
                            toolB: 'Expected Result',
                            comparison: [
                                { toolA: '/api/todos/1', toolB: 'Node.js todo' },
                                { toolA: '/api/todos/2', toolB: 'Express.js todo' },
                                { toolA: '/api/todos/3', toolB: 'React.js todo' },
                                { toolA: '/api/todos/10', toolB: '404 Not Found' },
                                { toolA: '/api/todos/abc', toolB: '400 Bad Request' },
                            ],
                        },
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
                        text: 'GraphQL Todo project-oda same lookup flow-ah Express + Prisma REST API-la:',
                    },
                    {
                        type: 'code',
                        text: `// Backend – Express + Prisma
        app.get("/api/todos/:id", async (req, res) => {
        try {
            const todoId = Number(req.params.id);

            if (!Number.isInteger(todoId) || todoId <= 0) {
            return res.status(400).json({
                message: "Invalid todo ID",
            });
            }

            const todo = await prisma.todo.findUnique({
            where: {
                id: todoId,
            },
            });

            if (!todo) {
            return res.status(404).json({
                message: "Todo not found",
            });
            }

            return res.status(200).json({
            success: true,
            data: todo,
            });
        } catch (error) {
            return res.status(500).json({
            message: "Something went wrong",
            });
        }
        });

        // Frontend – React
        const todoId = 1;
        const response = await fetch(\`/api/todos/\${todoId}\`);
        const result = await response.json();`,
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-41',
        topicId: 'nodejs',
        title: 'Query Parameters (req.query)',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Query Parameters na URL-la `?` symbol-ku appuram additional information pass panradhu.',
                            'Express.js-la `req.query` use panni indha values-ah access pannalam (example: `GET /api/todos?status=completed` → `req.query.status` is `"completed"`).',
                            'Simple-ah sonna, search, filter, sorting, pagination madhiri functionalities implement panna Query Parameters use pannuvom.',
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
                        text: 'Query Parameters use panradhoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Search functionality implement panna (`/api/users?search=arun`).',
                            'Data filtering panna (`/api/products?category=mobile`).',
                            'Sorting implement panna (`/api/products?sort=price`).',
                            'Pagination implement panna (`/api/products?page=2&limit=10`).',
                            'Optional information pass panna & large datasets-ah manageable-ah display panna.',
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
                        text: `React Frontend: GET /api/todos?status=completed&page=2
                │
                ▼
        Express Server receives request
                │
                ▼
        req.query  ──▶  { status: "completed", page: "2" }
                │
                ▼
        Backend Processing (Filter completed todos & get page 2)
                │
                ▼
        JSON Response (Filtered results returned)`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Pagination calculation: `startIndex = (page - 1) * limit`. Example: `page = 2`, `limit = 2` → `startIndex = 2` (first 2 records skip aagi next 2 records return aagum).',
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
                            'Query parameters are used to pass additional information through the URL.',
                            'In Express.js, we access them using req.query.',
                            'We commonly use query parameters for searching, filtering, sorting, and pagination.',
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
                            'Query Parameters na URL-la additional values pass panradhu.',
                            'Express.js-la req.query use panni values access pannuvom.',
                            'Mainly search, filtering, sorting and pagination functionalities implement panna use pannuvom.',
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
                        type: 'code',
                        text: `// 1. Single Query Parameter: GET /api/users?name=Arun
        app.get("/api/users", (req, res) => {
        res.json({ searchName: req.query.name });
        });

        // 2. Multiple Query Parameters: GET /api/products?category=mobile&brand=samsung
        app.get("/api/products", (req, res) => {
        const { category, brand } = req.query;
        res.json({ category, brand });
        });

        // 3. Search & Sorting examples
        // GET /api/users?search=arun
        // GET /api/products?sort=price&order=desc`,
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Route Parameters vs Query Parameters',
                            toolA: 'Feature',
                            toolB: 'Route Params vs Query Params',
                            comparison: [
                                {
                                    toolA: 'Purpose',
                                    toolB: 'Route: Specific resource identify | Query: Filter / Search / Sort',
                                },
                                {
                                    toolA: 'Express Property',
                                    toolB: 'Route: req.params | Query: req.query',
                                },
                                {
                                    toolA: 'URL & Symbol',
                                    toolB: 'Route: /todos/10 (:id) | Query: /todos?status=done (?key=value)',
                                },
                                {
                                    toolA: 'Mandatory',
                                    toolB: 'Route: Usually required | Query: Usually optional',
                                },
                            ],
                        },
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Query parameters `?`-ku appuram start aagum; multiple parameters-ku `&` use pannuvom.',
                            'Values usually string-ah varum (repeated keys or nested query configs can produce other structures).',
                            'Database queries-la use panradhukku munna validate pannanum.',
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
                        text: 'Todo API-la filter, search, and pagination implement panra Express example:',
                    },
                    {
                        type: 'code',
                        text: `import express from "express";

        const app = express();

        const todos = [
        { id: 1, title: "Learn Node.js", completed: true },
        { id: 2, title: "Learn Express.js", completed: false },
        { id: 3, title: "Learn React.js", completed: true },
        { id: 4, title: "Learn TypeScript", completed: false },
        { id: 5, title: "Learn MongoDB", completed: true },
        ];

        app.get("/api/todos", (req, res) => {
        const { status, search, page = "1", limit = "2" } = req.query;

        let filteredTodos = [...todos];

        if (status === "completed") {
            filteredTodos = filteredTodos.filter((todo) => todo.completed);
        }
        if (status === "pending") {
            filteredTodos = filteredTodos.filter((todo) => !todo.completed);
        }

        if (typeof search === "string" && search.trim()) {
            filteredTodos = filteredTodos.filter((todo) =>
            todo.title.toLowerCase().includes(search.toLowerCase())
            );
        }

        const pageNumber = Number(page);
        const limitNumber = Number(limit);

        if (
            !Number.isInteger(pageNumber) ||
            pageNumber < 1 ||
            !Number.isInteger(limitNumber) ||
            limitNumber < 1
        ) {
            return res.status(400).json({ message: "Invalid pagination values" });
        }

        const startIndex = (pageNumber - 1) * limitNumber;
        const paginatedTodos = filteredTodos.slice(startIndex, startIndex + limitNumber);

        res.json({
            success: true,
            total: filteredTodos.length,
            page: pageNumber,
            limit: limitNumber,
            data: paginatedTodos,
        });
        });

        app.listen(3000, () => {
        console.log("Server running on port 3000");
        });`,
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Test URLs & Functionality',
                            toolA: 'URL',
                            toolB: 'Functionality',
                            comparison: [
                                { toolA: '/api/todos', toolB: 'All todos' },
                                { toolA: '/api/todos?status=completed', toolB: 'Completed todos' },
                                { toolA: '/api/todos?status=pending', toolB: 'Pending todos' },
                                { toolA: '/api/todos?search=react', toolB: 'Search React todo' },
                                { toolA: '/api/todos?page=2&limit=2', toolB: 'Pagination' },
                                { toolA: '/api/todos?status=completed&page=1&limit=2', toolB: 'Filter + pagination' },
                            ],
                        },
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
                        text: 'Todo project-la React frontend + Express + Prisma database-level filtering & pagination:',
                    },
                    {
                        type: 'code',
                        text: `// Frontend – React
        const response = await fetch("/api/todos?status=completed&page=1&limit=10");
        const result = await response.json();

        // Backend – Express + Prisma
        app.get("/api/todos", async (req, res) => {
        try {
            const page = Number(req.query.page ?? 1);
            const limit = Number(req.query.limit ?? 10);
            const status = req.query.status;

            if (
            !Number.isInteger(page) ||
            page < 1 ||
            !Number.isInteger(limit) ||
            limit < 1 ||
            limit > 100
            ) {
            return res.status(400).json({ message: "Invalid pagination values" });
            }

            const where = {};
            if (status === "completed") where.completed = true;
            else if (status === "pending") where.completed = false;

            const [todos, total] = await Promise.all([
            prisma.todo.findMany({
                where,
                skip: (page - 1) * limit,
                take: limit,
            }),
            prisma.todo.count({ where }),
            ]);

            return res.status(200).json({
            success: true,
            total,
            page,
            limit,
            data: todos,
            });
        } catch (error) {
            return res.status(500).json({ message: "Failed to fetch todos" });
        }
        });`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Inga Prisma database level-la filtering and pagination perform pannuthu. So large datasets irundhalum ellaa records-um first fetch panna vendiya avasiyam illa.',
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Route Parameters vs Query Parameters',
                    },
                    {
                        type: 'paragraph',
                        text: 'Interview-la romba common-ah kekkura question.',
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Route Parameters vs Query Parameters',
                            toolA: 'Feature',
                            toolB: 'Route Parameters',
                            toolC: 'Query Parameters',
                            comparison: [
                                {
                                    toolA: 'Purpose',
                                    toolB: 'Specific resource identify',
                                    toolC: 'Filter / Search / Sort',
                                },
                                {
                                    toolA: 'Express property',
                                    toolB: 'req.params',
                                    toolC: 'req.query',
                                },
                                {
                                    toolA: 'URL',
                                    toolB: '/todos/10',
                                    toolC: '/todos?status=done',
                                },
                                {
                                    toolA: 'Mandatory',
                                    toolB: 'Usually required for that route',
                                    toolC: 'Usually optional',
                                },
                                {
                                    toolA: 'Symbol',
                                    toolB: ':id',
                                    toolC: '?key=value',
                                },
                            ],
                        },
                    },
                    {
                        type: 'paragraph',
                        text: 'Easy way to understand:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '/todos/10 → Specific todo venum.',
                            '/todos?status=completed → Completed todos ellam venum.',
                        ],
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-42',
        topicId: 'nodejs',
        title: 'Request Body (req.body)',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Request Body na, frontend-lendhu backend-ku HTTP request moolama send panra actual data.',
                            'Express.js-la `req.body` use panni request body-la irukkura data-ah access pannalam; usually `POST`, `PUT`, `PATCH` requests-la use pannuvom.',
                            'Simple-ah sonna, frontend form-la enter panra data-ah backend-ku send panna Request Body use pannuvom (example: `{ "title": "Learn Express.js", "completed": false }`).',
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
                        text: 'Request Body use panradhoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'New user details receive panna (registration).',
                            'New todo create panna.',
                            'Existing data update panna.',
                            'Login credentials receive panna.',
                            'Form submission handle panna & JSON payloads process panna.',
                        ],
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
                        type: 'code',
                        text: `React Frontend (HTTP POST + Content-Type: application/json)
        │  Payload: { "title": "Learn Express.js" }
        ▼
        express.json() middleware  ──▶  Parses JSON into JS object
        ▼
        req.body  ──▶  { title: "Learn Express.js" }
        ▼
        Route Handler  ──▶  Validate & process data
        ▼
        Response  ──▶  Created data returned to frontend`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Important: `app.use(express.json());` configure pannala na JSON request body automatically parse aagadhu.',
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
                            'Request body contains the data sent by the client to the server.',
                            'In Express.js, we access this data using `req.body` and use `express.json()` middleware to parse incoming JSON data.',
                            'It is commonly used in POST, PUT, and PATCH requests.',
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
                            'Request Body na frontend-lendhu backend-ku send panra data.',
                            'Express.js-la `req.body` use panni data access pannuvom; JSON data parse panna `express.json()` middleware use pannuvom.',
                            'Mainly POST, PUT and PATCH requests-la use pannuvom.',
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
                            '**`express.json()`**: `app.use(express.json())` incoming JSON payload-ah JS object-ah convert panni `req.body`-la attach pannum.',
                            '**`Content-Type` Header**: Frontend JSON data send pannumbodhu `Content-Type: application/json` header mandatory.',
                        ],
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Route Params vs Query Params vs Request Body',
                            toolA: 'Feature',
                            toolB: 'Example & Express Access',
                            comparison: [
                                {
                                    toolA: 'Route Params (Which resource?)',
                                    toolB: '/todos/10  →  req.params',
                                },
                                {
                                    toolA: 'Query Params (How to filter/search?)',
                                    toolB: '/todos?page=2  →  req.query',
                                },
                                {
                                    toolA: 'Request Body (What data sending?)',
                                    toolB: '{ "title": "Todo" }  →  req.body',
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
                        text: 'POST request moolama new Todo create panra Express + React `fetch` example:',
                    },
                    {
                        type: 'code',
                        text: `// Backend – server.js
        import express from "express";

        const app = express();
        app.use(express.json());

        let todos = [];

        app.post("/api/todos", (req, res) => {
        const { title, completed } = req.body;

        const newTodo = {
            id: Date.now(),
            title,
            completed: completed ?? false,
        };

        todos.push(newTodo);

        res.status(201).json({
            success: true,
            message: "Todo created successfully",
            data: newTodo,
        });
        });

        app.listen(3000, () => {
        console.log("Server running on port 3000");
        });

        // Frontend – React Fetch
        const response = await fetch("/api/todos", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            title: "Learn Express.js",
            completed: false,
        }),
        });

        const result = await response.json();`,
                    },
                    {
                        type: 'paragraph',
                        text: '`JSON.stringify()` JavaScript object-ah JSON string-ah convert panni request body-la send pannum.',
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
                        text: 'GraphQL Todo project context-la Express + Prisma validation & create flow:',
                    },
                    {
                        type: 'code',
                        text: `// Backend – Express + Prisma
        app.use(express.json());

        app.post("/api/todos", async (req, res) => {
        try {
            const { title, completed } = req.body;

            if (!title || typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Valid title is required",
            });
            }

            const todo = await prisma.todo.create({
            data: {
                title: title.trim(),
                completed: completed ?? false,
            },
            });

            return res.status(201).json({
            success: true,
            data: todo,
            });
        } catch (error) {
            return res.status(500).json({
            success: false,
            message: "Failed to create todo",
            });
        }
        });

        // Frontend – React
        const createTodo = async (title) => {
        const response = await fetch("/api/todos", {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            },
            body: JSON.stringify({
            title,
            completed: false,
            }),
        });

        return response.json();
        };`,
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-43',
        topicId: 'nodejs',
        title: 'Middleware in Express.js',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Middleware na Express.js application-la request and response ku naduvula execute aagura function.',
                            'Client request server-ku varumbodhu, route handler execute aagurathukku munnaadi middleware execute aagalam.',
                            'Middleware request-a check pannalam, modify pannalam, response send pannalam, illa next middleware-ku pass pannalam.',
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
                        text: 'Middleware use pannurathoda main purpose common operations-a reusable-a handle pannurathu. Ovvoru API route-layum same logic repeat panna vendiyathillai:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Request logging',
                            'Authentication check',
                            'Request body parsing',
                            'CORS handling',
                            'Request validation',
                            'Error handling',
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
                        text: '**How – Express request lifecycle & execution order:**',
                    },
                    {
                        type: 'code',
                        text: `Client Request: GET /api/todos
                │
                ▼
        Middleware 1 (Request Logging)
                │  next()
                ▼
        Middleware 2 (Authentication Check)
                │  next()
                ▼
        Route Handler (GET /api/todos)
                │
                ▼
        Response to Client (Todo list JSON)`,
                    },
                    {
                        type: 'code',
                        text: `function myMiddleware(req, res, next) {
        // Middleware logic
        next();
        }`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`req` – Client request details.',
                            '`res` – Response object.',
                            '`next()` – Next middleware or route handler-ku control pass pannum.',
                            '**Important:** `next()` call pannalum, response send pannalum request continue aagum. Rendum pannama irundha request hang aagidum.',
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
                            'Middleware is a function that runs between the request and response cycle in Express.js.',
                            'We use it for common tasks like logging, authentication, and validation.',
                            'It can modify the request or response, send a response, or call next() to continue.',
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
                            'Middleware na request and response ku naduvula execute aagura function.',
                            'Logging, authentication, validation madhiri common operations handle panna use pannuvom.',
                            'next() call pannina next middleware or route handler execute aagum.',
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
                        type: 'table',
                        content: {
                            title: 'Types of Middleware in Express.js',
                            toolA: 'Middleware Type',
                            toolB: 'Usage',
                            comparison: [
                                {
                                    toolA: 'Application-level',
                                    toolB: 'Entire application-ku apply pannalam',
                                },
                                {
                                    toolA: 'Router-level',
                                    toolB: 'Specific router-ku apply pannalam',
                                },
                                {
                                    toolA: 'Built-in',
                                    toolB: 'Express provide pannura middleware',
                                },
                                {
                                    toolA: 'Error-handling',
                                    toolB: 'Errors handle panna use pannuvom',
                                },
                            ],
                        },
                    },
                    {
                        type: 'paragraph',
                        text: '**Built-in middleware examples:**',
                    },
                    {
                        type: 'code',
                        text: `app.use(express.json());
        app.use(express.urlencoded({ extended: true }));
        app.use(express.static("public"));`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`express.json()` – JSON request body parse pannum.',
                            '`express.urlencoded()` – Form URL-encoded data parse pannum.',
                            '`express.static()` – Static files serve pannum.',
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
                        text: 'Simple logging middleware example:',
                    },
                    {
                        type: 'code',
                        text: `const express = require("express");

        const app = express();

        // Middleware
        function loggerMiddleware(req, res, next) {
        console.log(\`\${req.method} \${req.url}\`);
        next();
        }

        // Register middleware
        app.use(loggerMiddleware);

        // Route
        app.get("/todos", (req, res) => {
        res.json({
            message: "Todo list fetched successfully",
        });
        });

        app.listen(3000, () => {
        console.log("Server running on port 3000");
        });`,
                    },
                    {
                        type: 'code',
                        text: `// Console Output
        GET /todos

        // Response
        {
        "message": "Todo list fetched successfully"
        }`,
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
                        text: 'GraphQL Todo project domain-a REST API-la implement panrom nu imagine pannunga. Common logging middleware:',
                    },
                    {
                        type: 'code',
                        text: `const express = require("express");

        const app = express();

        app.use(express.json());

        // Request logger
        app.use((req, res, next) => {
        console.log("API Request:", req.method, req.url);
        next();
        });

        // Todo API
        app.get("/api/todos", async (req, res) => {
        const todos = await prisma.todo.findMany();
        res.json(todos);
        });`,
                    },
                    {
                        type: 'paragraph',
                        text: '`/api/todos` endpoint-ku request varumbodhu logger middleware first execute aagum. Adhukku appuram Prisma database-la irundhu todos fetch panni response send pannum.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-44',
        topicId: 'nodejs',
        title: 'Custom Middleware in Express.js',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Custom Middleware na nammale create pannura middleware function.',
                            'Express.js `express.json()` madhiri built-in middleware provide pannalum, namma project requirement-ku etha madhiri own middleware create pannalam.',
                            'Common use cases: request logging, authentication check, API key verification, request validation, role checking.',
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
                        text: 'Ovvoru route-layum authentication or validation logic repeat panna vendiyathillai. Custom middleware benefits:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Code reusability',
                            'Avoid code duplication',
                            'Better code organization',
                            'Easy maintenance',
                            'Common logic centralized-ah handle pannalam',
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
                        text: '**How – Condition pass aana `next()`, fail aana response:**',
                    },
                    {
                        type: 'code',
                        text: `Client Request: GET /api/profile
                │
                ▼
        Custom Auth Middleware (Check Authorization token)
                │
                ├── Token valid? Yes ──▶ next() ──▶ Route Handler
                └── Token valid? No  ──▶ 401 Response (Stop request)`,
                    },
                    {
                        type: 'code',
                        text: `function customMiddleware(req, res, next) {
        // Our custom logic
        next();
        }`,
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
                            'Custom middleware is a middleware function that we create based on our application requirements.',
                            'We can use it for authentication, logging, and validation.',
                            'It helps us reuse common logic across multiple routes.',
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
                            'Custom middleware na namma application requirement-ku etha madhiri create pannura middleware.',
                            'Authentication, logging, validation madhiri common logic-a reusable-ah handle panna use pannuvom.',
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
                        type: 'table',
                        content: {
                            title: 'Registering Custom Middleware',
                            toolA: 'Registration Type',
                            toolB: 'Usage & Scope',
                            comparison: [
                                {
                                    toolA: 'Application-level (app.use(fn))',
                                    toolB: 'Registration-ku appuram varra matching requests-ku apply aagum',
                                },
                                {
                                    toolA: 'Route-level (app.get("/profile", fn, handler))',
                                    toolB: 'Specific route-ku mattum apply aagum',
                                },
                            ],
                        },
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`app.use(customMiddleware)` – Matching application routes-ku apply pannum.',
                            '`app.get("/profile", customMiddleware, handler)` – Single route-ku mattum guard/middleware attach pannum.',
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
                        text: 'Custom logging middleware example:',
                    },
                    {
                        type: 'code',
                        text: `const express = require("express");

        const app = express();

        function loggerMiddleware(req, res, next) {
        console.log("Request Method:", req.method);
        console.log("Request URL:", req.url);
        next();
        }

        // Apply middleware to all matching routes
        app.use(loggerMiddleware);

        app.get("/todos", (req, res) => {
        res.json({ message: "Todos fetched successfully" });
        });

        app.get("/users", (req, res) => {
        res.json({ message: "Users fetched successfully" });
        });

        app.listen(3000);`,
                    },
                    {
                        type: 'code',
                        text: `// Console output for GET /todos
        Request Method: GET
        Request URL: /todos`,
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
                        text: 'Todo application-ku API key verification middleware (`x-api-key`):',
                    },
                    {
                        type: 'code',
                        text: `const express = require("express");

        const app = express();

        function verifyApiKey(req, res, next) {
        const apiKey = req.headers["x-api-key"];

        if (apiKey !== process.env.API_KEY) {
            return res.status(401).json({
            message: "Invalid API key",
            });
        }

        next();
        }

        // Protected Todo API
        app.get("/api/todos", verifyApiKey, async (req, res) => {
        const todos = await prisma.todo.findMany();
        res.json(todos);
        });

        app.listen(3000);`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Valid `x-api-key` irundha `next()` call aagi Prisma todos fetch pannum.',
                            'Wrong or missing key irundha `401 Unauthorized` response return pannum.',
                        ],
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Execution:**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Client `/api/todos` request send pannum',
                            '`verifyApiKey` middleware execute aagum.',
                            'Request header-la API key check pannum.',
                            'Correct key irundha `next()` execute aagum.',
                            'Prisma database-la todos fetch pannum.',
                            'Response client-ku send aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Wrong API key irundha 401 Unauthorized response return pannum.',
                    },
                ],
            },
        ],
    }),
];
