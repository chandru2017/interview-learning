import type { IQuestion } from '@/types';

import { createQuestion } from '@/lib/questions/create-question';
import NonBlockingIOFlowImg from '@/public/concept/nodejs/non-blocking-flow.png';
import CallbackFlowImg from '@/public/concept/nodejs/callback-flow.png';
import PromiseFlowImg from '@/public/concept/nodejs/promise-excution-flow.png';
import ErrorHandlingFlowImg from '@/public/concept/nodejs/error-handling-flow.png';

export const nodeFundConceptSet3: IQuestion[] = [
    createQuestion({
        id: 'node-js-11',
        topicId: 'nodejs',
        title: 'Non-blocking I/O in Node.js',
        difficulty: 'Advanced',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Non-blocking I/O Enpathu File System, Database, Network madhiri I/O operations complete aagura varaikkum JavaScript main thread wait pannama, other operations execute panna allow pannura approach.',
                            'Simple-ah sollanumna, oru operation response-kaga wait pannumbodhu, main thread block aagama next task-ah execute pannum.',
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
                        text: 'Non-blocking I/O use pannurathoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Main thread block aagama irukka.',
                            'Multiple requests handle panna.',
                            'Application performance improve panna.',
                            'Server responsiveness maintain panna.',
                            'I/O operations efficient-ah handle panna.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Example: Oru API request database response-kaga wait pannumbodhu, Node.js other incoming requests-ah process panna mudiyum.',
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
                        text: 'Node.js Non-blocking I/O architecture flow indha diagram-la paarpom.',
                    },
                    {
                        type: 'image',
                        url: NonBlockingIOFlowImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Step-by-step:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Client API request send pannum.',
                            'Node.js main thread request handler execute pannum.',
                            'Database or file operation request pannumbodhu, appropriate I/O mechanism-ku delegate pannum.',
                            'Main thread wait pannama next request or task process pannum.',
                            'I/O operation complete aana callback or Promise continuation ready aagum.',
                            'Event Loop moolama JavaScript continuation execute aagi response return aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Important: Ella I/O operations-um Thread Pool use pannaadhu. Network I/O generally OS asynchronous mechanisms use pannum. File System operations commonly libuv Thread Pool use pannum.',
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
                            'Non-blocking I/O allows Node.js to perform I/O operations without blocking the main JavaScript thread.',
                            'When an operation like a database query or file read is requested, Node.js handles it asynchronously.',
                            'Meanwhile, the main thread can process other tasks. Once the operation completes, its callback or Promise continuation is executed.',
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
                            'Non-blocking I/O na, File System, Database, Network operations nadakkumbodhu main JavaScript thread block aagama irukkura approach.',
                            'Node.js asynchronous-ah I/O operation handle pannum. Andha time-la main thread other requests process pannum.',
                            'Operation complete aana callback or Promise continuation execute aagum.',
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
                        text: 'Oru restaurant example eduthuppom. Oru customer food order pannuraaru. Chef food prepare panna kitchen-ku order send pannuraaru. Food ready aagura varaikkum chef summa wait pannama next customer order prepare pannuraaru. Food ready aana customer-ku serve pannuraaru.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Same concept Node.js-layum:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Customer order = API Request',
                            'Chef = Main Thread',
                            'Kitchen = I/O operation handling',
                            'Food ready notification = Callback / Promise completion',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Main thread I/O response-kaga block aagama other work continue pannum.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Blocking vs Non-blocking:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Blocking I/O: Operation mudiyura varaikkum wait pannum; main thread block aagalam; other work delay aagalam.',
                            'Non-blocking I/O: Wait pannama continue pannum; main thread available-ah irukkum; other work process panna mudiyum.',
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
                        text: 'Blocking Example:',
                    },
                    {
                        type: 'code',
                        text: `const fs = require("node:fs");

        console.log("Start");

        const data = fs.readFileSync("sample.txt", "utf8");

        console.log(data);
        console.log("End");`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `Start
        File Content
        End`,
                    },
                    {
                        type: 'paragraph',
                        text: '`readFileSync()` file read complete aagura varaikkum main thread block pannum.',
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Non-blocking Example:',
                    },
                    {
                        type: 'code',
                        text: `const fs = require("node:fs");

        console.log("Start");

        fs.readFile("sample.txt", "utf8", (err, data) => {
        if (err) {
            console.error(err);
            return;
        }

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
        File Content`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Inga `readFile()` asynchronous-ah work aagurathala, file read complete aagura varaikkum main thread wait pannaadhu.',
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
                        text: 'Nammoda GraphQL Todo App-la Prisma use pannumbodhu Non-blocking I/O concept apply aaguthu.',
                    },
                    {
                        type: 'code',
                        text: `const resolvers = {
        Query: {
            todos: async () => {
            const todos = await prisma.todo.findMany();

            return todos;
            },
        },
        };`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Execution flow:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Frontend-lendhu todos query varum.',
                            'GraphQL Yoga resolver execute pannum.',
                            'Prisma PostgreSQL database-kku query send pannum.',
                            'Database response-kaga JavaScript main thread block aagadhu.',
                            'Andha time-la Node.js other requests process panna mudiyum.',
                            'Database response vandha piragu Promise resolve aagi resolver continue aagum.',
                            'Todos frontend-ku return aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Idhu thaan nammoda Todo App-la Non-blocking I/O concept-oda practical usage.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-12',
        topicId: 'nodejs',
        title: 'Asynchronous: Callbacks in Node.js',
        difficulty: 'Advanced',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Callback Enpathu oru function-ah innoru function-ku argument-ah pass pannuradhu.',
                            'Andha function, required operation execute aana piragu call pannapadum.',
                            'Simple-ah sollanumna, oru function execution mudinja piragu innoru function execute aaganumna, andha second function-ah callback-ah pass pannalam.',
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
                        text: 'Callbacks use pannurathoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Asynchronous operations handle panna.',
                            'Oru operation complete aana piragu next operation execute panna.',
                            'Reusable functions create panna.',
                            'File System and HTTP operations handle panna.',
                            'Event handling implement panna.',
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
                        text: 'Callback execution flow indha simple diagram-la paarpom.',
                    },
                    {
                        type: 'image',
                        url: CallbackFlowImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Step-by-step:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Oru callback function create pannuvom.',
                            'Andha function-ah another function-ku argument-ah pass pannuvom.',
                            'Main function required operation execute pannum.',
                            'Operation complete aana callback function call pannum.',
                            'Callback-kku result or error pass pannalam.',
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
                            'A callback is a function passed as an argument to another function.',
                            'It is commonly used to execute code after an operation completes.',
                            'In Node.js, callbacks are widely used for asynchronous operations like file handling and event handling.',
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
                            'Callback na oru function-ah innoru function-ku argument-ah pass pannuradhu.',
                            'Oru operation complete aana piragu specific code execute panna callbacks use pannuvom.',
                            'Node.js-la file handling and event handling madhiri asynchronous operations-la callbacks commonly use aagum.',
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
                        text: 'Oru simple real-life example eduthuppom. Nee oru restaurant-la food order pannura:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Nee food order pannura – Main Function.',
                            'Restaurant food prepare pannuthu – Operation.',
                            'Food ready aana unakku inform pannuranga – Callback.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Food ready aana piragu notification varanum nu already solli vechirukka. Adhe madhiri, oru function complete aana piragu another function execute aaganumna callback use pannuvom.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Callbacks rendu type-la use aagalam:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Synchronous Callback: Immediate-ah same execution flow-la call aagum.',
                            'Asynchronous Callback: Oru asynchronous operation complete aana piragu later call aagum.',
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
                        text: 'Example 1 – Basic Callback',
                    },
                    {
                        type: 'code',
                        text: `function greet(name, callback) {
        console.log("Hello " + name);

        callback();
        }

        function welcome() {
        console.log("Welcome to Node.js");
        }

        greet("Chandra", welcome);`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `Hello Chandra
        Welcome to Node.js`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Inga `welcome` function-ah `greet()`-ku argument-ah pass pannirukkom. `greet()` execute aana piragu `callback()` call aagum.',
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Example 2 – Asynchronous Callback',
                    },
                    {
                        type: 'code',
                        text: `const fs = require("node:fs");

        fs.readFile("sample.txt", "utf8", (err, data) => {
        if (err) {
            console.log(err);
            return;
        }

        console.log(data);
        });

        console.log("File reading started");`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `File reading started
        File Content`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Inga `readFile()` operation complete aana piragu callback execute aagum. Node.js-la idhu Error-first Callback pattern.',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'First argument `err` – Error irundha adhu varum.',
                            'Second argument `data` – Success aana result varum.',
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
                        text: 'Nammoda GraphQL Todo App-la callback concept-ah purinjukka Node.js HTTP server example paaru:',
                    },
                    {
                        type: 'code',
                        text: `import { createServer } from "node:http";

        const server = createServer((req, res) => {
        res.end("Todo API is running");
        });

        server.listen(4000, () => {
        console.log("Server running on port 4000");
        });`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Explanation:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`createServer()`-ku request handler callback pass pannirukkom.',
                            'Client request varumbodhu request handler execute aagum.',
                            '`server.listen()`-ku innoru callback pass pannirukkom.',
                            'Server successfully start aana listen callback execute aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Ippadi Node.js HTTP server-la callbacks use panni request handling and server startup events manage pannuvom.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-13',
        topicId: 'nodejs',
        title: 'Asynchronous: Promises in Node.js',
        difficulty: 'Advanced',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Promise enpathu JavaScript-la asynchronous operation-oda future result-ah represent pannura object.',
                            'Oru asynchronous operation success aagalam, failure aagalam, illa innum complete aagama pending-la irukkalam.',
                            'Promise-ku three states irukku: Pending (innum complete aagala), Fulfilled (success aagiduchu), Rejected (fail aagiduchu).',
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
                        text: 'Promises use pannurathoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Asynchronous operations clean-ah handle panna.',
                            'Callback nesting reduce panna.',
                            'Success and error handling separate-ah manage panna.',
                            'Multiple async operations chain panna.',
                            'async/await use panna foundation provide panna.',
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
                        text: 'Promise execution flow indha diagram-la paarpom.',
                    },
                    {
                        type: 'image',
                        url: PromiseFlowImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Step-by-step:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`new Promise()` use panni Promise create pannuvom.',
                            'Promise initial-ah Pending state-la irukkum.',
                            'Operation success aana `resolve()` call pannuvom.',
                            'Operation fail aana `reject()` call pannuvom.',
                            '`.then()` success result-ah handle pannum.',
                            '`.catch()` error-ah handle pannum.',
                            '`.finally()` success or failure rendu situation-layum execute aagum.',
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
                            'A Promise is a JavaScript object that represents the eventual result of an asynchronous operation.',
                            'It has three states: Pending, Fulfilled, and Rejected.',
                            'We use .then() to handle success, .catch() to handle errors, and .finally() for cleanup operations.',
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
                            'Promise na asynchronous operation-oda future result-ah represent pannura JavaScript object.',
                            'Idhula Pending, Fulfilled, Rejected nu three states irukku.',
                            'Success handle panna .then(), error handle panna .catch(), rendu situation-layum execute aaganumna .finally() use pannuvom.',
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
                        text: 'Oru online shopping example eduthuppom. Nee oru product order pannura:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Order place pannumbodhu – Pending.',
                            'Order successfully confirm aana – Fulfilled.',
                            'Payment fail aana – Rejected.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Order success aana confirmation message varum; fail aana error message varum. Same madhiri asynchronous operation result immediately kidaikkama later kidaikkum. Andha future result-ah Promise represent pannum.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Callback vs Promise:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Callback: Function pass pannuvom; nested callbacks increase aagalam; error handling manually manage pannanum; complex code maintain panna difficult.',
                            'Promise: Promise object return aagum; chaining use pannalam; `.catch()` use pannalam; comparatively clean.',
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
                        text: 'Example 1 – Creating a Promise',
                    },
                    {
                        type: 'code',
                        text: `const orderProduct = new Promise((resolve, reject) => {
        const paymentSuccess = true;

        if (paymentSuccess) {
            resolve("Order confirmed");
        } else {
            reject("Payment failed");
        }
        });

        orderProduct
        .then((result) => {
            console.log(result);
        })
        .catch((error) => {
            console.log(error);
        })
        .finally(() => {
            console.log("Order process completed");
        });`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `Order confirmed
        Order process completed`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Explanation:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Promise create pannrom.',
                            '`paymentSuccess` true-ah irukku.',
                            '`resolve()` call aagum.',
                            '`.then()` success message print pannum.',
                            '`.finally()` execute aagum.',
                        ],
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Example 2 – Promise Chaining',
                    },
                    {
                        type: 'code',
                        text: `Promise.resolve(10)
        .then((value) => {
            return value * 2;
        })
        .then((value) => {
            return value + 5;
        })
        .then((result) => {
            console.log(result);
        })
        .catch((error) => {
            console.log(error);
        });`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `25`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Inga first `10 * 2 = 20`, next `20 + 5 = 25`. Oru `.then()` return pannura value next `.then()`-ku pass aagum.',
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
                        text: 'Nammoda GraphQL Todo App-la Prisma methods Promise return pannum.',
                    },
                    {
                        type: 'code',
                        text: `async function getTodos() {
        return prisma.todo.findMany();
        }

        getTodos()
        .then((todos) => {
            console.log(todos);
        })
        .catch((error) => {
            console.error("Failed to fetch todos:", error);
        });`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Execution flow:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`getTodos()` call pannuvom.',
                            'Prisma database query execute pannum.',
                            'Promise success aana `.then()` execute aagum.',
                            'Database query fail aana `.catch()` execute aagum.',
                            'Result or error handle pannalam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Idhu nammoda actual Todo App-la irukkura Prisma asynchronous database operations-oda same Promise concept.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-14',
        topicId: 'nodejs',
        title: 'Asynchronous: Async / Await in Node.js',
        difficulty: 'Advanced',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Promise enpathu JavaScript-la asynchronous operation-oda future result-ah represent pannura object.',
                            'Oru asynchronous operation success aagalam, failure aagalam, illa innum complete aagama pending-la irukkalam.',
                            'Promise-ku three states irukku: Pending (innum complete aagala), Fulfilled (success aagiduchu), Rejected (fail aagiduchu).',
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
                        text: 'Promises use pannurathoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Asynchronous operations clean-ah handle panna.',
                            'Callback nesting reduce panna.',
                            'Success and error handling separate-ah manage panna.',
                            'Multiple async operations chain panna.',
                            'async/await use panna foundation provide panna.',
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
                        text: 'Promise execution flow indha diagram-la paarpom.',
                    },
                    {
                        type: 'image',
                        url: PromiseFlowImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Step-by-step:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`new Promise()` use panni Promise create pannuvom.',
                            'Promise initial-ah Pending state-la irukkum.',
                            'Operation success aana `resolve()` call pannuvom.',
                            'Operation fail aana `reject()` call pannuvom.',
                            '`.then()` success result-ah handle pannum.',
                            '`.catch()` error-ah handle pannum.',
                            '`.finally()` success or failure rendu situation-layum execute aagum.',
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
                            'A Promise is a JavaScript object that represents the eventual result of an asynchronous operation.',
                            'It has three states: Pending, Fulfilled, and Rejected.',
                            'We use .then() to handle success, .catch() to handle errors, and .finally() for cleanup operations.',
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
                            'Promise na asynchronous operation-oda future result-ah represent pannura JavaScript object.',
                            'Idhula Pending, Fulfilled, Rejected nu three states irukku.',
                            'Success handle panna .then(), error handle panna .catch(), rendu situation-layum execute aaganumna .finally() use pannuvom.',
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
                        text: 'Oru online shopping example eduthuppom. Nee oru product order pannura:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Order place pannumbodhu – Pending.',
                            'Order successfully confirm aana – Fulfilled.',
                            'Payment fail aana – Rejected.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Order success aana confirmation message varum; fail aana error message varum. Same madhiri asynchronous operation result immediately kidaikkama later kidaikkum. Andha future result-ah Promise represent pannum.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Callback vs Promise:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Callback: Function pass pannuvom; nested callbacks increase aagalam; error handling manually manage pannanum; complex code maintain panna difficult.',
                            'Promise: Promise object return aagum; chaining use pannalam; `.catch()` use pannalam; comparatively clean.',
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
                        text: 'Example 1 – Creating a Promise',
                    },
                    {
                        type: 'code',
                        text: `const orderProduct = new Promise((resolve, reject) => {
        const paymentSuccess = true;

        if (paymentSuccess) {
            resolve("Order confirmed");
        } else {
            reject("Payment failed");
        }
        });

        orderProduct
        .then((result) => {
            console.log(result);
        })
        .catch((error) => {
            console.log(error);
        })
        .finally(() => {
            console.log("Order process completed");
        });`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `Order confirmed
        Order process completed`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Explanation:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Promise create pannrom.',
                            '`paymentSuccess` true-ah irukku.',
                            '`resolve()` call aagum.',
                            '`.then()` success message print pannum.',
                            '`.finally()` execute aagum.',
                        ],
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Example 2 – Promise Chaining',
                    },
                    {
                        type: 'code',
                        text: `Promise.resolve(10)
        .then((value) => {
            return value * 2;
        })
        .then((value) => {
            return value + 5;
        })
        .then((result) => {
            console.log(result);
        })
        .catch((error) => {
            console.log(error);
        });`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `25`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Inga first `10 * 2 = 20`, next `20 + 5 = 25`. Oru `.then()` return pannura value next `.then()`-ku pass aagum.',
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
                        text: 'Nammoda GraphQL Todo App-la Prisma methods Promise return pannum.',
                    },
                    {
                        type: 'code',
                        text: `async function getTodos() {
        return prisma.todo.findMany();
        }

        getTodos()
        .then((todos) => {
            console.log(todos);
        })
        .catch((error) => {
            console.error("Failed to fetch todos:", error);
        });`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Execution flow:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`getTodos()` call pannuvom.',
                            'Prisma database query execute pannum.',
                            'Promise success aana `.then()` execute aagum.',
                            'Database query fail aana `.catch()` execute aagum.',
                            'Result or error handle pannalam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Idhu nammoda actual Todo App-la irukkura Prisma asynchronous database operations-oda same Promise concept.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-15',
        topicId: 'nodejs',
        title: 'Asynchronous: Error Handling in Node.js',
        difficulty: 'Advanced',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Error Handling enpathu application execute aagumbodhu varra errors-ah identify panni, handle panni, appropriate response return pannura process.',
                            'Node.js-la different types of errors irukkum: Syntax Error (syntax mistake), Runtime Error (execution time error), Operational Error (DB/network/file failures), Logical Error (incorrect result).',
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
                        text: 'Error Handling use pannurathoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Application unexpected-ah crash aagama protect panna.',
                            'Errors identify and debug panna.',
                            'User-friendly error messages return panna.',
                            'API reliability improve panna.',
                            'Sensitive internal error details expose aagama prevent panna.',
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
                        text: 'Node.js error handling execution flow indha diagram-la paarpom.',
                    },
                    {
                        type: 'image',
                        url: ErrorHandlingFlowImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Common error-handling methods:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`try/catch` – Synchronous and awaited asynchronous errors handle panna.',
                            '`.catch()` – Promise rejection handle panna.',
                            '`throw` – Custom error throw panna.',
                            '`finally` – Success or failure rendu situation-layum cleanup execute panna.',
                            'Global error handlers – Process-level unexpected errors observe panna.',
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
                            'Error handling in Node.js is the process of identifying and managing errors in an application.',
                            'I use try/catch for synchronous and async/await operations, and catch handlers for Promises.',
                            'In APIs, I return proper error messages and status codes without exposing sensitive internal details. I also log errors for debugging and monitoring.',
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
                            'Node.js-la Error Handling na application-la varra errors-ah identify panni properly manage pannuradhu.',
                            'Synchronous and async/await operations-ku try/catch, Promise-ku .catch() use pannuvom.',
                            'API-la proper error message and status code return pannuvom. Internal sensitive details client-ku expose panna maatom. Debugging-kaga errors log pannuvom.',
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
                        text: 'Oru online shopping example eduthuppom. Nee payment pannumbodhu:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Payment success aana order confirm aagum.',
                            'Payment fail aana appropriate error message show aaganum.',
                            'Server error aana user-ku technical database details show panna koodadhu.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Same madhiri Node.js backend-la error vandha adhai catch panni, correct response return pannanum.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Important: Error handling na error-ah hide pannuradhu illa. Error-ah identify panni, safe-ah handle pannuradhu.',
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
                        text: 'Example 1 – Synchronous Error',
                    },
                    {
                        type: 'code',
                        text: `try {
        const result = 10 / 0;

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        console.log(result);
        } catch (error) {
        console.log("Error:", error.message);
        } finally {
        console.log("Execution completed");
        }`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `Error: Invalid calculation
        Execution completed`,
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Example 2 – Async/Await Error',
                    },
                    {
                        type: 'code',
                        text: `async function getUser() {
        try {
            const user = await Promise.reject(
            new Error("User not found")
            );

            console.log(user);
        } catch (error) {
            console.log("Error:", error.message);
        }
        }

        getUser();`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `Error: User not found`,
                    },
                ],
            },
            {
                label: '3',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Example 3 – Promise Error',
                    },
                    {
                        type: 'code',
                        text: `Promise.reject(new Error("API failed"))
        .then((result) => {
            console.log(result);
        })
        .catch((error) => {
            console.log(error.message);
        });`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `API failed`,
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
                        text: 'Nammoda GraphQL Todo App-la Prisma database operation fail aana eppadi handle pannalam nu paarpom:',
                    },
                    {
                        type: 'code',
                        text: `const resolvers = {
        Query: {
            todos: async () => {
            try {
                return await prisma.todo.findMany();
            } catch (error) {
                console.error("Failed to fetch todos:", error);

                throw new Error("Unable to fetch todos");
            }
            },
        },
        };`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Execution flow:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Frontend todos query send pannum.',
                            'GraphQL resolver execute aagum.',
                            'Prisma database query perform pannum.',
                            'Database operation fail aana `catch` block execute aagum.',
                            'Server-side error log pannuvom.',
                            'Safe error message GraphQL response-la return pannuvom.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Prisma error codes mapping (production-level error handling):',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`P2025` – Record not found',
                            '`P2002` – Unique constraint conflict',
                            '`P2003` – Foreign key constraint failure',
                        ],
                    },
                ],
            },
        ],
    }),
];
