import type { IQuestion } from '@/types';

import { createQuestion } from '@/lib/questions/create-question';

export const expressJSConceptSet3: IQuestion[] = [
    createQuestion({
        id: 'node-js-45',
        topicId: 'nodejs',
        title: 'Error Handling Middleware in Express.js',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Error Handling Middleware na Express.js application-la varra errors-a centrally handle panna use pannura special middleware.',
                            'Normal middleware-la `(req, res, next)` irukkum,',
                            'Error Handling Middleware-la four parameters irukkum: `(err, req, res, next)`.',
                            'Application-la error vandha, andha error-a receive panni consistent response send pannum.',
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
                        text: 'Ovvoru route-layum separate-ah error response handle panna code duplication aagum. Main benefits:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Centralized error handling',
                            'Consistent API error response',
                            'Less code duplication',
                            'Easy debugging and maintenance',
                            'Better error logging',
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
                        text: '**How – `next(error)` flow:**',
                    },
                    {
                        type: 'code',
                        text: `Client Request: GET /api/todos/10
                │
                ▼
        Route Handler (Fetch Todo from DB)
                │  Error occurs (404 / DB error)
                ▼
        next(error)  ──▶  Error Handling Middleware (err, req, res, next)
                                │
                                ▼
                            404 / 500 JSON response`,
                    },
                    {
                        type: 'code',
                        text: `function errorHandler(err, req, res, next) {
        // Handle error
        }`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Important flow:**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Client request send pannum.',
                            'Route handler execute aagum.',
                            'Error occur aana `next(error)` call pannuvom.',
                            'Express Error Handling Middleware-ku control pass pannum.',
                            'Middleware error details check panni response send pannum.',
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
                            'Error handling middleware is used to handle application errors in one place in Express.js.',
                            'It has four parameters: error, request, response, and next.',
                            'We use it to send consistent error responses and avoid repeating error-handling logic in every route.',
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
                            'Error Handling Middleware na application-la varra errors-a centralized-ah handle pannurathu.',
                            'Idhula four parameters irukkum: err, req, res, next.',
                            'Different API routes-la varra errors-a single place-la handle pannalam.',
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
                            title: 'Error Handler Parameters',
                            toolA: 'Parameter',
                            toolB: 'Purpose',
                            comparison: [
                                { toolA: 'err', toolB: 'Error details' },
                                { toolA: 'req', toolB: 'Client request' },
                                { toolA: 'res', toolB: 'Response object' },
                                { toolA: 'next', toolB: 'Next error handler-ku pass panna' },
                            ],
                        },
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'next() vs next(error)',
                            toolA: 'next()',
                            toolB: 'next(error)',
                            comparison: [
                                {
                                    toolA: 'Normal middleware flow continue aagum',
                                    toolB: 'Error-handling flow-ku pogum',
                                },
                                {
                                    toolA: 'Next middleware or route handler execute aagum',
                                    toolB: 'Error handler execute aagum',
                                },
                            ],
                        },
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Routes-ku appuram register pannanum; four parameters exact order-la irukkanum.',
                            'Production-la internal error details or stack trace client-ku expose panna koodathu.',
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
                        text: 'Simple `try/catch` + `next(error)` + centralized error handler:',
                    },
                    {
                        type: 'code',
                        text: `const express = require("express");

                            const app = express();

                            // Normal route
                            app.get("/todos", (req, res, next) => {
                            try {
                                throw new Error("Something went wrong");
                            } catch (error) {
                                next(error);
                            }
                            });

                            // Error handling middleware
                            app.use((err, req, res, next) => {
                            console.error(err.message);

                            res.status(500).json({
                                success: false,
                                message: "Internal server error",
                            });
                            });

                            app.listen(3000);`,
                    },
                    {
                        type: 'code',
                        text: `// Response
                            {
                            "success": false,
                            "message": "Internal server error"
                        }`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Code explanation:**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '`/todos` route request receive pannum.',
                            '`throw new Error()` error create pannum.',
                            '`catch` block error-a catch pannum.',
                            '`next(error)` error-a middleware-ku pass pannum.',
                            'Error Handling Middleware 500 response send pannum.',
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
                        text: 'Todo API + Prisma-la `400`, `404`, and `500` status codes centralized error handler-ku route panradhu:',
                    },
                    {
                        type: 'code',
                        text: `const express = require("express");

        const app = express();

        // Get Todo by ID
        app.get("/api/todos/:id", async (req, res, next) => {
        try {
            const todoId = Number(req.params.id);

            if (!Number.isInteger(todoId) || todoId <= 0) {
            const error = new Error("Invalid Todo ID");
            error.statusCode = 400;
            throw error;
            }

            const todo = await prisma.todo.findUnique({
            where: { id: todoId },
            });

            if (!todo) {
            const error = new Error("Todo not found");
            error.statusCode = 404;
            throw error;
            }

            res.json(todo);
        } catch (error) {
            next(error);
        }
        });

        // Centralized error handler
        app.use((err, req, res, next) => {
        console.error(err);

        const statusCode = err.statusCode || 500;

        res.status(statusCode).json({
            success: false,
            message: statusCode === 500 ? "Internal server error" : err.message,
        });
        });`,
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Scenario Status Mapping',
                            toolA: 'Scenario',
                            toolB: 'Status Code',
                            comparison: [
                                { toolA: 'Invalid Todo ID', toolB: '400' },
                                { toolA: 'Todo not found', toolB: '404' },
                                { toolA: 'Unexpected database error', toolB: '500' },
                                { toolA: 'Successful request', toolB: '200' },
                            ],
                        },
                    },
                    {
                        type: 'paragraph',
                        text: 'Production note: Express 5-la async rejections automatically error middleware-ku forward aagum; Express 4-la explicit `try/catch` + `next(error)` or async wrapper use pannanum.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-46',
        topicId: 'nodejs',
        title: 'REST API Development using Express.js',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'REST API Development na client and server HTTP protocol use panni communicate pannura API create pannurathu.',
                            'REST API-la resources-a URLs moolama access pannuvom (example: Todo application-la `/api/todos` resource).',
                        ],
                    },
                    {
                        type: 'code',
                        text: `GET     /api/todos       → Get all todos
                            GET     /api/todos/1     → Get one todo
                            POST    /api/todos       → Create todo
                            PUT     /api/todos/1     → Replace todo
                            PATCH   /api/todos/1     → Update todo partially
                            DELETE  /api/todos/1     → Delete todo`,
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
                        text: 'Frontend and backend separate-ah irukkura applications-la (e.g., React + Express) REST API romba useful. Main benefits:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Frontend and backend separation',
                            'Standard HTTP methods use pannalam',
                            'Different clients (web, mobile) same API use pannalam',
                            'API maintain and extend panna easy',
                            'JSON format-la data exchange pannalam',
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
                        text: '**How – REST API request flow:**',
                    },
                    {
                        type: 'code',
                        text: `React Frontend (Add Todo)
                │  POST /api/todos + JSON body
                ▼
        Express.js Server (Middleware → Router → Controller)
                │
                ▼
        Service / Prisma (Business logic & DB operation)
                │
                ▼
        PostgreSQL Database (Save Todo record)
                │
                ▼
        JSON Response (201 Created + Todo data)`,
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
                            'REST API allows the frontend and backend to communicate using HTTP methods like GET, POST, PUT, PATCH, and DELETE.',
                            'In Express.js, we create routes to handle these requests.',
                            'We usually return data in JSON format with the appropriate HTTP status code.',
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
                            'REST API na frontend and backend communicate panna use pannura approach.',
                            'GET, POST, PUT, PATCH, DELETE madhiri HTTP methods use panni different operations handle pannuvom.',
                            'Express.js-la routes create panni JSON response return pannuvom.',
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
                            title: 'REST API Layers',
                            toolA: 'Layer',
                            toolB: 'Responsibility',
                            comparison: [
                                { toolA: 'Routes', toolB: 'API URL and HTTP method define pannum' },
                                { toolA: 'Controller', toolB: 'Request and response handle pannum' },
                                { toolA: 'Service', toolB: 'Business logic handle pannum' },
                                { toolA: 'Database', toolB: 'Data store and retrieve pannum' },
                            ],
                        },
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'HTTP Methods Practical Difference',
                            toolA: 'Method',
                            toolB: 'Purpose & Example',
                            comparison: [
                                { toolA: 'GET', toolB: 'Data fetch – Get all todos' },
                                { toolA: 'POST', toolB: 'New record create – Create todo' },
                                { toolA: 'PUT', toolB: 'Full record replace – Replace todo details' },
                                { toolA: 'PATCH', toolB: 'Partial update – Change completed status' },
                                { toolA: 'DELETE', toolB: 'Record delete – Delete todo' },
                            ],
                        },
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Common HTTP Status Codes',
                            toolA: 'Status',
                            toolB: 'Meaning',
                            comparison: [
                                { toolA: '200', toolB: 'OK' },
                                { toolA: '201', toolB: 'Created' },
                                { toolA: '204', toolB: 'No Content' },
                                { toolA: '400', toolB: 'Bad Request' },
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
                        text: 'In-memory data vechu full CRUD REST API (server restart aana reset aagum):',
                    },
                    {
                        type: 'code',
                        text: `const express = require("express");

        const app = express();
        app.use(express.json());

        let todos = [{ id: 1, title: "Learn Node.js", completed: false }];

        // GET - All todos
        app.get("/api/todos", (req, res) => {
        res.status(200).json(todos);
        });

        // GET - Todo by ID
        app.get("/api/todos/:id", (req, res) => {
        const id = Number(req.params.id);
        const todo = todos.find((item) => item.id === id);
        if (!todo) return res.status(404).json({ message: "Todo not found" });
        res.status(200).json(todo);
        });

        // POST - Create todo
        app.post("/api/todos", (req, res) => {
        const { title } = req.body;
        if (!title || typeof title !== "string") {
            return res.status(400).json({ message: "Valid title is required" });
        }
        const newTodo = { id: Date.now(), title, completed: false };
        todos.push(newTodo);
        res.status(201).json(newTodo);
        });

        // PUT - Replace todo
        app.put("/api/todos/:id", (req, res) => {
        const id = Number(req.params.id);
        const { title, completed } = req.body;
        const index = todos.findIndex((item) => item.id === id);
        if (index === -1) return res.status(404).json({ message: "Todo not found" });
        if (typeof title !== "string" || typeof completed !== "boolean") {
            return res.status(400).json({ message: "Title and completed are required" });
        }
        todos[index] = { id, title, completed };
        res.status(200).json(todos[index]);
        });

        // PATCH - Partial update
        app.patch("/api/todos/:id", (req, res) => {
        const id = Number(req.params.id);
        const todo = todos.find((item) => item.id === id);
        if (!todo) return res.status(404).json({ message: "Todo not found" });

        const { title, completed } = req.body;
        if (title !== undefined) {
            if (typeof title !== "string") return res.status(400).json({ message: "Title must be a string" });
            todo.title = title;
        }
        if (completed !== undefined) {
            if (typeof completed !== "boolean") return res.status(400).json({ message: "Completed must be a boolean" });
            todo.completed = completed;
        }
        res.status(200).json(todo);
        });

        // DELETE - Delete todo
        app.delete("/api/todos/:id", (req, res) => {
        const id = Number(req.params.id);
        const index = todos.findIndex((item) => item.id === id);
        if (index === -1) return res.status(404).json({ message: "Todo not found" });
        todos.splice(index, 1);
        res.status(204).send();
        });

        app.listen(3000, () => console.log("Server running on port 3000"));`,
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Postman / Thunder Client Test Matrix',
                            toolA: 'Method & URL',
                            toolB: 'Request Body',
                            comparison: [
                                { toolA: 'GET /api/todos', toolB: 'Not required' },
                                { toolA: 'GET /api/todos/1', toolB: 'Not required' },
                                { toolA: 'POST /api/todos', toolB: '{"title":"Learn Express"}' },
                                { toolA: 'PUT /api/todos/1', toolB: '{"title":"Learn Express","completed":true}' },
                                { toolA: 'PATCH /api/todos/1', toolB: '{"completed":true}' },
                                { toolA: 'DELETE /api/todos/1', toolB: 'Not required' },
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
                        text: 'GraphQL Todo domain-a Express REST API + Prisma + PostgreSQL-la implement panradhu:',
                    },
                    {
                        type: 'code',
                        text: `// Create Todo using Prisma
        app.post("/api/todos", async (req, res, next) => {
        try {
            const { title } = req.body;
            if (!title || typeof title !== "string") {
            return res.status(400).json({ message: "Valid title is required" });
            }
            const todo = await prisma.todo.create({
            data: { title, completed: false },
            });
            res.status(201).json(todo);
        } catch (error) {
            next(error);
        }
        });

        // Get all Todos
        app.get("/api/todos", async (req, res, next) => {
        try {
            const todos = await prisma.todo.findMany();
            res.status(200).json(todos);
        } catch (error) {
            next(error);
        }
        });`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Real project execution flow:**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'React frontend-la user Add Todo click pannuvanga.',
                            'React `POST /api/todos` request send pannum.',
                            'Express route request receive pannum.',
                            'Middleware request body parse and validate pannum.',
                            'Prisma `create()` database-la Todo save pannum.',
                            'PostgreSQL saved record return pannum.',
                            'Express JSON response frontend-ku send pannum.',
                            'React UI-la new Todo display aagum.',
                        ],
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-47',
        topicId: 'nodejs',
        title: 'CORS in Express.js',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'CORS na Cross-Origin Resource Sharing.',
                            'Browser-la frontend and backend different origins-la run aagumbodhu, frontend backend API access panna browser additional security checks perform pannum.',
                            'Backend correct CORS headers provide pannina, browser frontend-ku API response access panna allow pannum (example: `http://localhost:5173` vs `http://localhost:4000`).',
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
                        text: 'CORS use pannurathoda main purpose different origins-la irukkura frontend and backend communicate panna permission control panradhu:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Allowed frontend domains define panna.',
                            'Allowed HTTP methods control panna.',
                            'Allowed request headers specify panna.',
                            'Credentials-based requests-ku permission configure panna.',
                            'Important: CORS is a browser security mechanism, NOT authentication.',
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
                        text: '**How – Origin check & Preflight (`OPTIONS`) flow:**',
                    },
                    {
                        type: 'code',
                        text: `React Frontend (http://localhost:5173)
                │  GET /api/todos (or OPTIONS preflight for certain cross-origin requests)
                ▼
        Express Backend (http://localhost:4000) ─▶ CORS Middleware checks Origin
                │
                ├── Allowed? Yes ─▶ CORS headers ─▶ Browser allows response access
                └── Allowed? No  ─▶ Browser blocks access (Frontend cannot read response)`,
                    },
                    {
                        type: 'code',
                        text: `// Preflight Request example
        OPTIONS /api/todos
        Origin: http://localhost:5173
        Access-Control-Request-Method: POST
        Access-Control-Request-Headers: content-type

        // Allowed Response Headers
        Access-Control-Allow-Origin: http://localhost:5173
        Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Note: Ella request-kum preflight nadakkathu; certain cross-origin requests mattum preflight trigger pannum.',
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
                            'CORS stands for Cross-Origin Resource Sharing.',
                            'It allows a browser to access resources from a different origin when the server permits it.',
                            'In Express.js, we use the CORS middleware to configure allowed origins, methods, and headers.',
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
                            'CORS na Cross-Origin Resource Sharing.',
                            'Frontend and backend different origins-la irukkumbodhu browser API response access panna server permission thevai.',
                            'Express-la CORS middleware use panni allowed origins, methods and headers configure pannuvom.',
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
                        text: '**Origin** = Protocol + Domain + Port (example: `http://localhost:5173` → `http`, `localhost`, `5173`).',
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Same-Origin vs Cross-Origin',
                            toolA: 'Frontend & Backend',
                            toolB: 'Type',
                            comparison: [
                                { toolA: 'localhost:3000 & localhost:3000', toolB: 'Same origin' },
                                { toolA: 'localhost:5173 & localhost:4000', toolB: 'Cross origin' },
                                { toolA: 'example.com & api.example.com', toolB: 'Cross origin' },
                            ],
                        },
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Important CORS Options',
                            toolA: 'Option',
                            toolB: 'Purpose',
                            comparison: [
                                { toolA: 'origin', toolB: 'Allowed frontend origin' },
                                { toolA: 'methods', toolB: 'Allowed HTTP methods' },
                                { toolA: 'allowedHeaders', toolB: 'Allowed request headers' },
                                { toolA: 'credentials', toolB: 'Allow credentials' },
                                { toolA: 'optionsSuccessStatus', toolB: 'OPTIONS response status' },
                            ],
                        },
                    },
                ],
            },
        ],
        simpleExample: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Step 1: Install CORS package**',
                    },
                    {
                        type: 'code',
                        text: `pnpm add cors
        pnpm add -D @types/cors`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Step 2: Configure middleware**',
                    },
                    {
                        type: 'code',
                        text: `const express = require("express");
        const cors = require("cors");

        const app = express();

        app.use(
        cors({
            origin: "http://localhost:5173",
            methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
            allowedHeaders: ["Content-Type", "Authorization"],
        })
        );

        app.use(express.json());

        app.get("/api/todos", (req, res) => {
        res.json([{ id: 1, title: "Learn Express", completed: false }]);
        });

        app.listen(4000);`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Step 3: React frontend-la API call**',
                    },
                    {
                        type: 'code',
                        text: `// React Frontend
        const response = await fetch("http://localhost:4000/api/todos");
        const todos = await response.json();
        console.log(todos);`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Important: `cors` middleware-a routes-ku munnaadi register pannunga. App-level `cors()` preflight requests-um handle pannum.',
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
                        text: 'Cross-origin deployment context (`https://graphql-todo-app.vercel.app` ↔ `https://graphql-todo-app-5szm.onrender.com`) with Express + Prisma:',
                    },
                    {
                        type: 'code',
                        text: `const express = require("express");
        const cors = require("cors");

        const app = express();

        const allowedOrigins = [
        "http://localhost:5173",
        "https://graphql-todo-app.vercel.app",
        ];

        app.use(
        cors({
            origin: allowedOrigins,
            methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
            allowedHeaders: ["Content-Type", "Authorization"],
            credentials: true,
        })
        );

        app.use(express.json());

        app.get("/api/todos", async (req, res, next) => {
        try {
            const todos = await prisma.todo.findMany();
            res.json(todos);
        } catch (error) {
            next(error);
        }
        });`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`credentials: true` irukkum bodhu `origin: "*"` avoid pannunga; exact allowed origin configure pannanum.',
                            'Cookies use pannina frontend `fetch`-la `credentials: "include"` set pannanum.',
                            'CORS authentication/authorization-ku replacement illa.',
                        ],
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-48',
        topicId: 'nodejs',
        title: 'Input Validation in Express.js',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Input Validation na client frontend-la irundhu backend-ku varra data correct-ah irukka, expected format-la irukka-nu check pannurathu.',
                            'Example: Todo create pannumbodhu `title` mandatory; `{ "title": "", "completed": "yes" }` madhiri invalid data-va backend reject pannanum.',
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
                        text: 'Frontend validation irundhalum Postman, mobile apps, or direct HTTP requests moolama yaar venaalum API call pannalam.',
                    },
                    {
                        type: 'paragraph',
                        text: '**Validation illana:**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Data consistency',
                            'Better API reliability',
                            'Early error detection',
                            'Database protection (invalid types/rows prevent aagum)',
                            'Better user experience & reduced security risks',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Main benefits:**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Data consistency',
                            'Better API reliability',
                            'Early error detection',
                            'Database protection (invalid types/rows prevent aagum)',
                            'Better user experience & reduced security risks',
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
                        text: '**How – Validation middleware flow:**',
                    },
                    {
                        type: 'code',
                        text: `Client Request: POST /api/todos  { "title": "Learn Express" }
                │
                ▼
        Validation Middleware (Zod schema check)
                │
                ├── Valid? Yes ──▶ next() ──▶ Controller ──▶ Database
                └── Valid? No  ──▶ 400 Bad Request (Validation errors)`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Simple Flow:**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Client request send pannum.',
                            'Middleware request data receive pannum.',
                            'Validation schema check pannum.',
                            'Valid-na next() call pannum.',
                            'Invalid-na 400 Bad Request response return pannum.',
                            'Valid data mattum controller and database-ku pogum.',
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
                            'Input validation is used to check whether the data received from the client is valid before processing it.',
                            'In Express.js, we can use libraries like Zod or Joi to validate request body, parameters, and query values.',
                            'This helps maintain data consistency and prevents invalid data from reaching the database.',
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
                            'Input validation na client-lendhu varra data correct-ah irukka-nu backend-la check pannurathu.',
                            'Express.js-la Zod or Joi use panni request body, params and query validate pannalam.',
                            'Idhu invalid data database-ku poguratha prevent pannum.',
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
                        text: '**Zod** oru schema validation library. Expected data structure define panni `safeParse()` moolama throw pannama validate pannalam.',
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'What Inputs We Can Validate',
                            toolA: 'Input',
                            toolB: 'Example',
                            comparison: [
                                { toolA: 'Request Body', toolB: 'req.body.title' },
                                { toolA: 'Route Params', toolB: 'req.params.id' },
                                { toolA: 'Query Params', toolB: 'req.query.completed' },
                                { toolA: 'Headers', toolB: 'req.headers.authorization' },
                            ],
                        },
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Common Zod Methods',
                            toolA: 'Method',
                            toolB: 'Purpose',
                            comparison: [
                                { toolA: 'z.string() / z.number() / z.boolean()', toolB: 'Type validation' },
                                { toolA: '.min(1) / .max(100)', toolB: 'Length constraints' },
                                { toolA: '.email()', toolB: 'Email format check' },
                                { toolA: '.optional()', toolB: 'Optional field' },
                                { toolA: '.safeParse()', toolB: 'Validate without throwing' },
                            ],
                        },
                    },
                ],
            },
        ],
        simpleExample: [
            {
                label: '',
                blocks: [
                    {
                        type: 'code',
                        text: `pnpm add zod`,
                    },
                    {
                        type: 'code',
                        text: `const { z } = require("zod");
        const express = require("express");

        const app = express();
        app.use(express.json());

        const todoSchema = z.object({
        title: z.string().min(1).max(100),
        completed: z.boolean().optional(),
        });

        app.post("/api/todos", (req, res) => {
        const result = todoSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
            message: "Validation failed",
            errors: result.error.issues,
            });
        }

        res.status(201).json({
            message: "Todo created successfully",
            data: result.data,
        });
        });

        app.listen(3000);`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Valid (`{ "title": "Learn Express", "completed": false }`) → `201` with `result.data`.',
                            'Invalid (`{ "title": "", "completed": "yes" }`) → `400 Bad Request` with `result.error.issues`.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Code explanation:**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '`todoSchema` expected data structure define pannuthu.',
                            '`safeParse(req.body)` incoming data validate pannuthu.',
                            '`result.success` validation success-ah illaya-nu check pannuthu.',
                            'Invalid-na 400 response send pannuthu.',
                            'Valid-na `result.data` validated data return pannum.',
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
                        text: 'Reusable `validateBody(schema)` middleware with Express + Prisma:',
                    },
                    {
                        type: 'code',
                        text: `
                        // Step 1: Validation schema
                        const { z } = require("zod");

        const createTodoSchema = z.object({
        title: z.string().trim().min(1).max(100),
        completed: z.boolean().optional(),
        });

        // Step 2: Custom validation middleware
        function validateBody(schema) {
        return (req, res, next) => {
            const result = schema.safeParse(req.body);

            if (!result.success) {
            return res.status(400).json({
                message: "Validation failed",
                errors: result.error.issues,
            });
            }

            req.body = result.data;
            next();
        };
        }

        // Step 3: Use middleware in API
        app.post(
        "/api/todos",
        validateBody(createTodoSchema),
        async (req, res, next) => {
            try {
            const todo = await prisma.todo.create({
                data: {
                title: req.body.title,
                completed: req.body.completed ?? false,
                },
            });

            res.status(201).json(todo);
            } catch (error) {
            next(error);
            }
        }
        );`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Reuse across routes: `validateBody(createTodoSchema)`, `validateBody(updateTodoSchema)`, `validateBody(createUserSchema)`.',
                        ],
                    },
                ],
            },
        ],
    }),
];
