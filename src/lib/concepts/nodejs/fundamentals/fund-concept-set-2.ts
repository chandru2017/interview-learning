import type { IQuestion } from '@/types';

import { createQuestion } from '@/lib/questions/create-question';
import SingleThreadedImg from '@/public/concept/nodejs/single-threaded-javascript-excution.png';
import NodejsEventLoopImg from '@/public/concept/nodejs/nodejs-event-loop.png';
import CallbackQueueFlowImg from '@/public/concept/nodejs/callback-queue-flow-img.png';
import MicrotaskQueueFlowImg from '@/public/concept/nodejs/microtask-queue-execution-flow.png';

export const nodeFundConceptSet2: IQuestion[] = [
    createQuestion({
        id: 'node-js-6',
        topicId: 'nodejs',
        title: 'Node.js Internals: Single-threaded Architecture in Node.js',
        difficulty: 'Advanced',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Node.js is called single-threaded because JavaScript code execution normally happens on one main thread.',
                            'Adhavathu, Node.js-la JavaScript code execute aagurathukku one main thread irukkum. Andha thread-la one time-la one JavaScript operation mattum execute aagum.',
                            'But important point:',
                            'Node.js is single-threaded for JavaScript execution, but its internal runtime can use multiple threads.',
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
                        text: 'Single-threaded architecture use pannurathala:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'JavaScript code execution simple-ah irukkum.',
                            'Thread management complexity kammi.',
                            'Multiple requests handle panna asynchronous operations help pannum.',
                            'I/O operations complete aagura varaikkum main thread wait panna vendiya avasiyam illa.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'For example, API request vandha database response varaikkum main thread block aagama other requests process panna mudiyum.',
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
                        text: 'First indha simple diagram paaru.',
                    },
                    {
                        type: 'image',
                        url: SingleThreadedImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Step-by-Step',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'JavaScript code main thread-la execute aagum.',
                            'Async operation request pannumbodhu, Node.js adhai OS or libuv-kku delegate pannum.',
                            'Main thread next JavaScript code execute pannum.',
                            'Async operation complete aana callback execute panna ready aagum.',
                            'Event Loop callback-ah main thread-ku schedule pannum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Important: Ella async operations-um Thread Pool-la execute aagadhu. Network I/O generally OS-level async mechanisms use pannum.',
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
                            'Node.js is single-threaded because JavaScript code executes on a single main thread.',
                            'However, Node.js uses the Event Loop, OS-level asynchronous operations, and the libuv Thread Pool to handle I/O operations.',
                            'This allows Node.js to handle multiple concurrent requests without blocking the main JavaScript thread.',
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
                            'Node.js single-threaded because JavaScript code one main thread-la execute aagum.',
                            'But Node.js Event Loop, OS asynchronous operations, and libuv Thread Pool use panni multiple requests handle pannum.',
                            'So, I/O operations nadakkumbodhu main JavaScript thread block aagama irukkum.',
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
                        text: 'Restaurant-la one chef irukkaru. Chef oru dish prepare panna start pannuraaru. Adhu cook aagura time-la chef summa wait pannama next dish preparation start pannuraaru.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Same concept Node.js-layum nadakkum.',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Main Thread = Chef',
                            'JavaScript execution = Dish preparation',
                            'Async I/O = Cooking process delegated outside',
                            'Callback = Dish ready aana notification',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Ippadi main thread wait pannama other JavaScript operations execute pannum.',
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
                        text: `console.log("Start");

setTimeout(() => {
  console.log("Timer Completed");
}, 1000);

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
Timer Completed`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Explanation:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Start immediately execute aagum.',
                            'setTimeout timer register pannittu JavaScript execution continue aagum.',
                            'End execute aagum.',
                            'Timer ready aana callback later execute aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Idhu main thread asynchronous work-kaga block aagala nu demonstrate pannuthu.',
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
                        text: 'Nammoda GraphQL Todo App-la:',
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
                        text: 'Indha code-la:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'GraphQL request varum.',
                            'todos resolver main JavaScript thread-la execute aagum.',
                            'prisma.todo.findMany() database query request pannum.',
                            'Database response wait pannumbodhu JavaScript thread block aagama other work process panna mudiyum.',
                            'Database response vandhadhum resolver continue aagi result return pannum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'So, nammoda Todo App-layum Node.js single-threaded JavaScript execution + asynchronous I/O concept use aaguthu.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-7',
        topicId: 'nodejs',
        title: 'Call Stack in Node.js',
        difficulty: 'Advanced',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Call Stack is a data structure used by JavaScript to manage function execution.',
                            'Idhu LIFO (Last In, First Out) principle-la work aagum.',
                            'Adhavathu, last-ah stack-kulla enter aana function first-ah execute aagi stack-lendhu veliya varum.',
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
                        text: 'Call Stack use pannurathoda purpose:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Function execution order maintain panna.',
                            'Function calls track panna.',
                            'Nested function calls manage panna.',
                            'Function execution complete aana stack-lendhu remove panna.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'For example, API request vandha database response varaikkum main thread block aagama other requests process panna mudiyum.',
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
                        text: 'Oru simple example paarpom.',
                    },
                    {
                        type: 'code',
                        text: `function first() {
                                console.log("First");
                                second();
                            }

                            function second() {
                                console.log("Second");
                                third();
                            }

                            function third() {
                                console.log("Third");
                            }

                            first();`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Execution order:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`first()` stack-kulla enter aagum.',
                            '`first()` inside `second()` call aagum.',
                            '`second()` inside `third()` call aagum',
                            '`third()` complete aagi stack-lendhu remove aagum.',
                            'Next `second()` complete aagum.',
                            'Finally `first()` complete aagum.',
                        ],
                    },
                    {
                        type: 'code',
                        text: `
                        Output:

                        First
                        Second
                        Third`,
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
                            'Call Stack is a data structure used by JavaScript to manage function execution.',
                            'It follows the LIFO principle, which means Last In, First Out.',
                            'When a function is called, it is added to the stack. When execution is completed, it is removed from the stack.',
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
                            'Call Stack enpathu JavaScript-la function execution manage panna use pannura data structure.',
                            'Idhu LIFO principle-la work aagum. Last-ah enter aana function first-ah execute aagi stack-lendhu remove aagum.',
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
                        text: 'Call Stack-ah oru plate stack madhiri imagine pannikko.',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'First plate-ah stack-la vaikkrom.',
                            'Adhukku mela second plate vaikkrom.',
                            'Adhukku mela third plate vaikkrom.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Ippo edukkumbodhu first-ah third plate thaan edukka mudiyum.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Same concept JavaScript functions-layum apply aagum.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Function call aana stack-kulla pogum. Function execution complete aana stack-lendhu veliya varum.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Remember: Call Stack synchronous JavaScript execution-ah manage pannum.',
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
                        text: `function greet() {
                            console.log("Hello");
                            }

                            function welcome() {
                            greet();
                            console.log("Welcome");
                            }

                            welcome();`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `Hello
                            Welcome`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Call Stack sequence:',
                    },
                    {
                        type: 'code',
                        text: `welcome()
                            ↓
                            greet()
                            ↓
                            greet() completes
                            ↓
                            welcome() continues
                            ↓
                            welcome() completes`,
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
                        text: 'Nammoda GraphQL Todo App-la resolver execution example:',
                    },
                    {
                        type: 'code',
                        text: `async function getTodos() {
                            const todos = await prisma.todo.findMany();
                            return todos;
                            }

                            function handleRequest() {
                            getTodos();
                            }

                            handleRequest();`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Execution flow:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '`handleRequest()` Call Stack-la enter aagum.',
                            '`getTodos()` call aagum.',
                            '`getTodos()` database query request pannum.',
                            '`await` reach aagumbodhu `getTodos()`-oda remaining execution suspend aagum; its current stack execution complete aagi handleRequest() continue aagum.',
                            'Database response vandha piragu `getTodos()`-oda continuation later execute aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Important: await use pannumbodhu entire Node.js main thread database response-kaga block aagadhu.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-8',
        topicId: 'nodejs',
        title: 'Event Loop in Node.js',
        difficulty: 'Advanced',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Event Loop enpathu  Node.js-la asynchronous operations-oda callbacks eppo execute aaganum nu manage pannura mechanism.',
                            'Simple-ah sollanumna, Call Stack-la synchronous JavaScript execution mudinju stack empty aagumbodhu, ready-ah irukkura asynchronous callbacks-ah Event Loop coordinate panni execute panna help pannum.',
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
                        text: 'Event Loop use pannurathoda main purpose:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Main JavaScript thread block aagama irukka.',
                            'Asynchronous operations handle panna.',
                            'Multiple requests efficiently process panna.',
                            'I/O operations complete aana callbacks execute panna.',
                            'Application responsive-ah irukka.',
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
                        text: 'Event Loop eppadi work aaguthunu indha simple flow-la paarpom.',
                    },
                    {
                        type: 'image',
                        url: NodejsEventLoopImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Step-by-step:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'JavaScript code Call Stack-la execute aagum.',
                            'Async operation request pannumbodhu, Node.js adhai timer, OS or libuv moolama handle panna arrange pannum.',
                            'Andha operation complete aana callback execute panna ready aagum.',
                            'Event Loop Node.js-oda event phases moolama ready callbacks-ah process pannum.',
                            'Callback execute aagumbodhu adhu Call Stack-la run aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Node.js Event Loop phases:',
                    },
                    {
                        type: 'paragraph',
                        text: 'Node.js Event Loop-la several phases irukku:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Timers – `setTimeout()` and `setInterval()` callbacks.',
                            'Pending Callbacks – sila deferred system I/O callbacks.',
                            'Poll – I/O events and callbacks process pannum.',
                            'Check – `setImmediate()` callbacks.',
                            'Close Callbacks – close events, for example socket close.',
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
                            'The Event Loop is a mechanism in Node.js that manages asynchronous operations.',
                            'It allows Node.js to execute non-blocking operations without blocking the main JavaScript thread.',
                            'When an asynchronous operation completes, the Event Loop helps schedule its callback for execution.',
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
                            'Event Loop enpathu Node.js-la asynchronous operations-ah manage pannura mechanism.',
                            'Idhu main JavaScript thread block aagama asynchronous operations handle panna help pannum.',
                            'Async operation complete aana, adhoda callback execute aaga Event Loop coordinate pannum.',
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
                        text: 'Event Loop-ah oru traffic signal madhiri imagine pannikko.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Road-la vehicles wait pannittu irukkum. Traffic signal green aana vehicles move aagum.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Same madhiri:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Call Stack = JavaScript execution nadakkura place.',
                            'Async callbacks = Execute aaga ready-ah wait pannura work.',
                            'Event Loop = Endha callback eppo execute aaganum nu coordinate pannura mechanism.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Call Stack busy-ah irundha, callback immediate-ah execute aaga mudiyadhu. Stack execution-ku ready aana piragu callback process aagum.',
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
                        text: `console.log("Start");

setTimeout(() => {
  console.log("Timer Callback");
}, 0);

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
Timer Callback`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Eppadi execute aaguthu?',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'console.log("Start") execute aagum.',
                            'setTimeout() timer callback-ah schedule pannum.',
                            'Adutha line execute aagi End print aagum.',
                            'Synchronous code mudinja piragu timer callback execute aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Important: setTimeout(..., 0) kuduthalum callback immediate-ah execute aagadhu. Minimum delay and Event Loop scheduling depend pannum.',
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
                        text: 'Nammoda GraphQL Todo App-la indha example paaru:',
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
                            'Frontend-lendhu todos GraphQL query varum.',
                            'GraphQL Yoga todos resolver-ah call pannum.',
                            'Resolver database query request pannum.',
                            'Database operation complete aagura varaikkum JavaScript thread block aagadhu.',
                            'Database response vandhadhum await-ku appuram irukkura code continue aagum.',
                            'Resolver result frontend-ku return aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Inga Event Loop, asynchronous operations complete aagumbodhu JavaScript continuation execute aaga coordinate pannurathula important role play pannuthu.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-9',
        topicId: 'nodejs',
        title: 'Callback Queue in Node.js',
        difficulty: 'Advanced',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Callback Queue enpathu asynchronous operation complete aana piragu, execute aaga ready-ah irukkura callbacks wait pannura queue.',
                            'Idhai Task Queue or Macrotask Queue-num solluvanga (context based).',
                            'Idhu FIFO (First In, First Out) principle-la work aagum; first-ah queue-kulla vandha callback first-ah process aagum.',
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
                        text: 'Callback Queue use pannurathoda main purpose:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Async callbacks-ah organize panna.',
                            'Callback execution order maintain panna.',
                            'Call Stack busy-ah irukkumbodhu callbacks wait panna.',
                            'Event Loop callbacks-ah appropriate time-la execute panna help panna.',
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
                        text: 'Callback Queue execution flow indha simple diagram-la paarpom.',
                    },
                    {
                        type: 'image',
                        url: CallbackQueueFlowImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Step-by-step:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'JavaScript-la `setTimeout()` call pannuvom.',
                            'Timer complete aana callback execute aaga ready aagum.',
                            'Callback appropriate queue-la wait pannum.',
                            'Event Loop, Call Stack available-ah irukkumbodhu callback-ah execute panna allow pannum.',
                            'Callback Call Stack-la execute aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Important note:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Node.js-la callbacks ellam ore queue-la mattum wait pannaadhu; different Event Loop phases-ku different callback handling irukku.',
                            'Indha example-la timer callback pathi simple-ah explain panrom.',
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
                            'The Callback Queue stores callbacks that are ready for execution after asynchronous operations.',
                            'It generally follows the FIFO principle.',
                            'The Event Loop coordinates with the Call Stack and executes callbacks when the JavaScript execution stack is available.',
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
                            'Callback Queue enpathu asynchronous operations complete aana piragu execute aaga ready-ah irukkura callbacks wait pannura place.',
                            'Idhu generally FIFO principle-la work aagum.',
                            'Event Loop, Call Stack available-ah irukkumbodhu callbacks-ah execute panna coordinate pannum.',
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
                        text: 'Oru bank token system example eduthuppom.',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Customers = Callbacks',
                            'Token Queue = Callback Queue',
                            'Counter = Call Stack',
                            'Token calling system = Event Loop',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Customers token vaangittu queue-la wait pannuvanga. Counter free aana, next customer call pannapaduvanga.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Same madhiri JavaScript-la Call Stack busy-ah irundha callback execute aaga mudiyadhu. Stack available aana piragu Event Loop callback execution-ah coordinate pannum.',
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
                        text: `console.log("Start");

        setTimeout(() => {
        console.log("Callback 1");
        }, 1000);

        setTimeout(() => {
        console.log("Callback 2");
        }, 1000);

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
        Callback 1
        Callback 2`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Explanation:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Start execute aagum.',
                            'First timer register aagum.',
                            'Second timer register aagum.',
                            'End execute aagum.',
                            'Timers ready aana piragu callbacks execute aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Inga rendu timers-um same delay-la start aagurathala, indha example-la first register panna callback first execute aagum.',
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
                        text: 'Nammoda GraphQL Todo App-la asynchronous API operation example:',
                    },
                    {
                        type: 'code',
                        text: `async function fetchTodos() {
        const todos = await prisma.todo.findMany();

        return todos;
        }`,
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
                            'Prisma database query request pannum.',
                            'Database response varumbodhu Promise settle aagum.',
                            'await-ku appuram irukkura continuation microtask scheduling moolama execute aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Important distinction: Indha Prisma Promise continuation normal Callback Queue-la wait pannaadhu; Promise reactions Microtask Queue-la schedule aagum. Adha next topic-la detail-ah paarkalam.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-10',
        topicId: 'nodejs',
        title: 'Microtask Queue in Node.js',
        difficulty: 'Advanced',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Microtask Queue enpathu Promise callbacks and other high-priority asynchronous callbacks execute aaga wait pannura queue.',
                            'JavaScript-la Promise `.then()`, `.catch()`, `.finally()` callbacks Microtask Queue-la schedule aagum.',
                            'Node.js-la `process.nextTick()`-ku separate queue irukku; adhu Promise Microtask Queue-oda same queue illa.',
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
                        text: 'Microtask Queue use pannurathoda main purpose:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Promise callbacks execute panna.',
                            'async/await asynchronous continuation handle panna.',
                            'Synchronous code mudinja udane pending microtasks process panna.',
                            'Asynchronous code execution order maintain panna.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Important: Microtasks generally normal timer callbacks vida earlier-ah process aagum.',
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
                        text: 'Microtask Queue execution flow indha simple diagram-la paarpom.',
                    },
                    {
                        type: 'image',
                        url: MicrotaskQueueFlowImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Step-by-step:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'First synchronous JavaScript code execute aagum.',
                            'Promise callback schedule aana Microtask Queue-la wait pannum.',
                            'Synchronous execution mudiyum.',
                            'Pending microtasks process aagum.',
                            'Microtasks complete aana piragu Event Loop next phase-ku move aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Note: Node.js-la `process.nextTick()` queue-ku Promise microtasks vida special priority irukku; adhaiyum example-la paarkalam.',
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
                            'The Microtask Queue stores high-priority callbacks such as Promise handlers.',
                            'After synchronous code execution, Node.js processes pending microtasks before moving to the next Event Loop phase.',
                            'It is commonly used by Promises and async/await.',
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
                            'Microtask Queue enpathu Promise callbacks madhiri high-priority callbacks wait pannura queue.',
                            'Synchronous code execution mudinja piragu, Node.js pending microtasks-ah process pannittu next Event Loop phase-ku pogum.',
                            'Promises and async/await indha mechanism use pannum.',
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
                        text: 'Oru office example eduthuppom. Unakku two types of work irukku:',
                    },
                    {
                        type: 'bullets',
                        items: ['Urgent work – Microtask Queue', 'Normal scheduled work – Timer callbacks'],
                    },
                    {
                        type: 'paragraph',
                        text: 'Current work mudinja udane urgent work-ah first complete pannuva. Adhukku appuram normal scheduled work handle pannuva.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Same madhiri JavaScript-la synchronous execution mudinja udane pending microtasks process aagum. Adhukku piragu next Event Loop phase callbacks execute aagum.',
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
                        text: 'Example 1 – Promise vs setTimeout',
                    },
                    {
                        type: 'code',
                        text: `console.log("Start");

        setTimeout(() => {
        console.log("Timer");
        }, 0);

        Promise.resolve().then(() => {
        console.log("Promise");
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
        Promise
        Timer`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Explanation:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Start execute aagum.',
                            'Timer callback schedule aagum.',
                            'Promise callback Microtask Queue-la schedule aagum.',
                            'End execute aagum.',
                            'Synchronous code mudiyum.',
                            'Promise callback first execute aagum.',
                            'Timer callback adutha Event Loop phase-la execute aagum.',
                        ],
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Example 2 – process.nextTick() vs Promise',
                    },
                    {
                        type: 'code',
                        text: `console.log("Start");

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
                        text: 'Output in normal Node.js CommonJS execution:',
                    },
                    {
                        type: 'code',
                        text: `Start
        End
        Next Tick
        Promise`,
                    },
                    {
                        type: 'paragraph',
                        text: '`process.nextTick()` callback, Promise microtask-ku munnadi process aagum in this example.',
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
                        text: 'Nammoda GraphQL Todo App-la async/await use pannumbodhu Microtask Queue concept work aaguthu.',
                    },
                    {
                        type: 'code',
                        text: `async function getTodos() {
        console.log("Fetching todos");

        const todos = await prisma.todo.findMany();

        console.log("Todos received");

        return todos;
        }

        console.log("Request started");

        getTodos();

        console.log("Request processing");`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Execution flow:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Request started print aagum.',
                            'getTodos() call aagum.',
                            'Fetching todos print aagum.',
                            'await database response-kaga function continuation-ah suspend pannum.',
                            'Main JavaScript execution continue aagi Request processing print aagum.',
                            'Database Promise resolve aana, await-ku appuram irukkura continuation Promise microtask-ah schedule aagum.',
                            'Todos received print aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Idhan moolama database response wait pannumbodhu main JavaScript thread block aagama irukkum.',
                    },
                ],
            },
        ],
    }),
];
