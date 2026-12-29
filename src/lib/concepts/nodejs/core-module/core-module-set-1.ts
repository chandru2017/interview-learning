import type { IQuestion } from '@/types';

import { createQuestion } from '@/lib/questions/create-question';
import FileSystemFlowImg from '@/public/concept/nodejs/file-system-flow.png';
import PathModuleFlowImg from '@/public/concept/nodejs/nodejs-path-module.png';
import OsModuleFlowImg from '@/public/concept/nodejs/os-module-flow.png';
import HttpModuleFlowImg from '@/public/concept/nodejs/http-module-flow.png';
import EventEmitterFlowImg from '@/public/concept/nodejs/event-emitter-flow.png';

export const nodeCoreModuleConceptSet1: IQuestion[] = [
    createQuestion({
        id: 'node-js-17',
        topicId: 'nodejs',
        title: 'File System (fs) Module',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'File System (`fs`) enpathu Node.js-la files and folders-ah manage panna use pannura built-in module.',
                            'Idha use panni files create, read, update, delete panna mudiyum (and folders create/delete pannalam).',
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
                        text: '`fs` module use pannurathoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Application data files-la store panna.',
                            'Configuration files read panna.',
                            'Logs maintain panna.',
                            'Files upload and download handle panna.',
                            'JSON files read and write panna.',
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
                        text: 'Node.js `fs` module execution flow indha diagram-la paarpom.',
                    },
                    {
                        type: 'image',
                        url: FileSystemFlowImg,
                    },
                    {
                        type: 'paragraph',
                        text: '`fs` module-la three important ways irukku:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Synchronous: `readFileSync()` – operation complete aagura varaikkum main thread block aagum.',
                            'Callback-based asynchronous: `readFile()` – operation complete aana callback execute aagum.',
                            'Promise-based asynchronous: `fs/promises` – `async/await` use panni handle pannalam.',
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
                            'The File System module is a built-in Node.js module used to work with files and directories.',
                            'We can read, write, update, and delete files using this module.',
                            'It supports synchronous, callback-based, and Promise-based asynchronous methods.',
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
                            'File System module na Node.js-la files and folders manage panna use pannura built-in module.',
                            'Idha use panni files read, write, update and delete pannalam.',
                            'Idhu synchronous, callback-based and Promise-based methods support pannum.',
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
                        text: 'Oru application-la user data save pannanum nu imagine pannikko:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'User details `users.json` file-la save pannalam.',
                            'Application errors `error.log` file-la store pannalam.',
                            'Configuration values `config.json` file-lendhu read pannalam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Indha madhiri file-related operations ellam Node.js `fs` module moolama perform pannalam.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Important: Large applications-la frequently changing business data store panna database use pannuvom. `fs` module mainly file-related operations-ku use aagum.',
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
                        text: 'First import pannuvom:',
                    },
                    {
                        type: 'code',
                        text: `const fs = require("node:fs/promises");`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Example 1 – Write File',
                    },
                    {
                        type: 'code',
                        text: `await fs.writeFile("sample.txt", "Hello Node.js");`,
                    },
                    {
                        type: 'paragraph',
                        text: 'File create aagi content save aagum.',
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Example 2 – Read File',
                    },
                    {
                        type: 'code',
                        text: `const data = await fs.readFile("sample.txt", "utf8");

        console.log(data);`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `Hello Node.js`,
                    },
                ],
            },
            {
                label: '3',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Example 3 – Append File',
                    },
                    {
                        type: 'code',
                        text: `await fs.appendFile("sample.txt", "\\nWelcome!");`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Existing content-ku additional content add aagum.',
                    },
                ],
            },
            {
                label: '4',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Example 4 – Delete File',
                    },
                    {
                        type: 'code',
                        text: `await fs.unlink("sample.txt");`,
                    },
                    {
                        type: 'paragraph',
                        text: 'File delete aagum. Note: Indha examples-ah `async` function-kulla execute pannanum.',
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
                        text: 'Nammoda GraphQL Todo App-la imagine pannina, application logs-ah file-la maintain panna `fs` use pannalam:',
                    },
                    {
                        type: 'code',
                        text: `import { appendFile } from "node:fs/promises";

        async function logRequest(message: string) {
        await appendFile(
            "app.log",
            \`\${new Date().toISOString()} - \${message}\\n\`
        );
        }

        await logRequest("Todo API request received");`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Execution flow:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'API request receive aagum.',
                            '`logRequest()` call aagum.',
                            '`appendFile()` log message-ah file-la append pannum.',
                            'Existing log content delete aagadhu.',
                            'New log entry add aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Idhu oru practical example. Nammoda current Todo App-la indha logging feature implement pannirukkom nu claim panna koodadhu.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-18',
        topicId: 'nodejs',
        title: 'Path Module (node:path)',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Path Module enpathu Node.js-la irukkura built-in module. Idha use panni file and folder paths-ah handle and manipulate pannalam.',
                            'For example: file name edukka, folder path find panna, file extension identify panna, absolute path create panna, and OS path differences handle panna.',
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
                        text: 'Path Module use panradhoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'File paths-ah safely create panna.',
                            'File name and folder name separate panna.',
                            'File extension identify panna.',
                            'Absolute path generate panna.',
                            'Windows (`\\`) and Linux/Mac (`/`) differences-ah automatically handle panni compatible-ah work panna.',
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
                        text: 'Node.js application-la `node:path` module import panni, adhoda methods use pannuvom.',
                    },
                    {
                        type: 'image',
                        url: PathModuleFlowImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Important Path Methods:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`path.join()` – Multiple path segments-ah join panni normalize pannum.',
                            '`path.resolve()` – Current working directory base panni absolute path create pannum.',
                            '`path.basename()` – File name mattum edukkum.',
                            '`path.dirname()` – Directory path edukkum.',
                            '`path.extname()` – File extension edukkum.',
                            '`path.parse()` – Path-ah different parts-ah split pannum.',
                            '`path.isAbsolute()` – Absolute path-ah check pannum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Important difference:**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '`path.join()` – Multiple path segments-ah join panni normalize pannum.',
                            '`path.resolve()` – Current working directory base panni absolute path create pannum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**__dirname vs process.cwd():**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '`__dirname` – CommonJS-la current JavaScript file irukkura directory path return pannum.',
                            '`process.cwd()` – Node.js process start aana current working directory return pannum (rendum same-ah irukkanum-nu avasiyam illa).',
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
                            'Path Module is a built-in Node.js module used to handle file and directory paths.',
                            'It provides methods like `join, resolve, basename, dirname, and extname`.',
                            'It also helps us handle paths across different operating systems.',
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
                            'Path Module enpathu Node.js-oda built-in module.',
                            'File and folder paths-ah manage panna use pannuvom.',
                            '`join, resolve, basename, dirname` madhiri methods use panni paths-ah easily handle pannalam.',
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
                        text: 'Oru application-la neraya files and folders irukkum. Namaku oru particular file-ah access pannanumna, adhoda correct path theriyanum. Path-ah manually concatenate pannama, Path Module use pannalam:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'File name mattum venumna `basename()`.',
                            'Folder path venumna `dirname()`.',
                            'Extension venumna `extname()`.',
                            'Full absolute path venumna `resolve()`.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Idhanala path-related errors reduce aagum. Different operating systems-layum consistent-ah work pannum.',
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
                        text: `const path = require("node:path");

        const filePath = "/projects/todo/server/index.js";

        // Get file name
        console.log(path.basename(filePath));
        // index.js

        // Get directory path
        console.log(path.dirname(filePath));
        // /projects/todo/server

        // Get file extension
        console.log(path.extname(filePath));
        // .js

        // Join multiple paths
        console.log(path.join("projects", "todo", "server"));
        // projects/todo/server

        // Get absolute path
        console.log(path.resolve("server", "index.js"));
        // Absolute path based on current working directory`,
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Example: `path.parse()`',
                    },
                    {
                        type: 'code',
                        text: `const path = require("node:path");

        const result = path.parse("/projects/todo/server/index.js");

        console.log(result);`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `{
        root: "/",
        dir: "/projects/todo/server",
        base: "index.js",
        ext: ".js",
        name: "index"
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
                        text: 'Namma GraphQL Todo App backend-ah example-ah eduthuppom. Suppose backend-la oru configuration file-ah read pannanum, andha file-oda path-ah create panna Path Module use pannalam:',
                    },
                    {
                        type: 'code',
                        text: `const path = require("node:path");
        const fs = require("node:fs/promises");

        const filePath = path.join(
        process.cwd(),
        "config",
        "settings.json"
        );

        const data = await fs.readFile(filePath, "utf8");

        console.log(data);`,
                    },
                    {
                        type: 'paragraph',
                        text: 'How it works:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`process.cwd()` current working directory-ah return pannum.',
                            '`path.join()` folder and file names-ah join pannum.',
                            '`fs.readFile()` actual file-ah read pannum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Idhu namma project-la implement pannirukkura feature illa; real project-la use panna koodiya example. Remember: `path` creates/manages paths, `fs` reads/writes/deletes files.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-19',
        topicId: 'nodejs',
        title: 'OS Module (node:os)',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'OS Module enpathu Node.js-la irukkura built-in module. Idha use panni namma application run aagura operating system pathina information-ah get pannalam.',
                            'For example: operating system name, CPU information, total memory and free memory, system architecture, hostname, and system uptime.',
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
                        text: 'OS Module use panradhoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Endha operating system-la application run aagudhunu identify panna.',
                            'CPU information get panna.',
                            'Available memory check panna.',
                            'System performance monitor panna.',
                            'OS-specific configurations handle panna.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Real-world example: Oru Node.js backend application different servers-la (Linux, Windows, macOS) run aagalam. Andha environment pathina information get panna OS Module useful-ah irukkum.',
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
                        text: 'Node.js application-la `node:os` module import panni, adhoda methods call pannuvom.',
                    },
                    {
                        type: 'image',
                        url: OsModuleFlowImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Important OS Methods:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`os.platform()` – Operating system platform return pannum.',
                            '`os.arch()` – CPU architecture return pannum.',
                            '`os.hostname()` – System hostname return pannum.',
                            '`os.cpus()` – CPU information return pannum.',
                            '`os.totalmem()` – Total RAM return pannum (bytes).',
                            '`os.freemem()` – Available free RAM return pannum (bytes).',
                            '`os.uptime()` – System uptime seconds-la return pannum.',
                            "`os.homedir()` – Current user's home directory return pannum.",
                            '`os.tmpdir()` – Temporary directory path return pannum.',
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
                            'OS Module is a built-in Node.js module used to get operating system information.',
                            'We can get details like platform, CPU, memory, hostname, and system uptime using its methods.',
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
                            'OS Module enpathu Node.js-oda built-in module.',
                            'Idha use panni operating system information get pannalam.',
                            'Platform, CPU, memory, hostname and system uptime madhiri details-ah access pannalam.',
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
                        text: 'Suppose namma Node.js application oru server-la run aagudhu. Andha server pathina details namakku theriyanum:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Server Linux-la run aagudha?',
                            'Total RAM evlo?',
                            'Free memory evlo?',
                            'CPU architecture enna?',
                            'System evlo nerama running-la irukku?',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Indha details-ah OS Module methods use panni get pannalam. One important point: `totalmem()` and `freemem()` values bytes-la return aagum; MB or GB-la display panna conversion pannanum.',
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
                        text: `const os = require("node:os");

        // Operating system
        console.log(os.platform());

        // CPU architecture
        console.log(os.arch());

        // Hostname
        console.log(os.hostname());

        // Total memory in GB
        console.log(
        (os.totalmem() / 1024 ** 3).toFixed(2)
        );

        // Free memory in GB
        console.log(
        (os.freemem() / 1024 ** 3).toFixed(2)
        );

        // System uptime in hours
        console.log(
        (os.uptime() / 3600).toFixed(2)
        );

        // CPU information
        console.log(os.cpus());`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Possible output:',
                    },
                    {
                        type: 'code',
                        text: `win32
        x64
        DESKTOP-123
        15.78
        6.42
        120.50`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output system-ku system different-ah irukkum.',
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
                        text: 'Namma GraphQL Todo App backend-ah example-ah eduthuppom. Suppose production server-la application run aagumbodhu, server health information monitor pannanum:',
                    },
                    {
                        type: 'code',
                        text: `const os = require("node:os");

        const getServerInfo = () => {
        return {
            platform: os.platform(),
            architecture: os.arch(),
            totalMemory: os.totalmem(),
            freeMemory: os.freemem(),
            cpuCount: os.cpus().length,
            uptime: os.uptime(),
        };
        };

        console.log(getServerInfo());`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Real project use case: Indha information-ah monitoring endpoint or internal diagnostics feature-la expose pannalam. Production server performance monitor panna useful-ah irukkum. Idhu possible implementation example; namma existing Todo App-la implement pannala.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-20',
        topicId: 'nodejs',
        title: 'HTTP Module (node:http)',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'HTTP Module enpathu Node.js-la irukkura built-in module. Idha use panni Node.js-la HTTP Server create pannalam; client and server-ku idaiyila HTTP request and response handle pannalam.',
                            'Simple-ah sollanumna: Express use pannama, plain Node.js-la backend server create panna HTTP Module use pannuvom.',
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
                        text: 'HTTP Module use panradhoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Backend HTTP Server create panna.',
                            'REST API build panna.',
                            'Client requests handle panna.',
                            'Server response send panna.',
                            'Request methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) handle panna.',
                            'Request and response headers manage panna.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Example: React frontend-la irundhu API call pannumbodhu, Node.js HTTP Server andha request-ah receive panni response send pannum.',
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
                        text: 'HTTP Module use panni server create pannumbodhu, client request send pannum; server request-ah process panni response return pannum.',
                    },
                    {
                        type: 'image',
                        url: HttpModuleFlowImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Important HTTP Methods:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '`GET` – Data retrieve panna.',
                            '`POST` – 	New data create panna.',
                            '`PUT` – Existing data update panna.',
                            '`PATCH` – Partial data update panna.',
                            '`DELETE` – Data delete panna.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Important HTTP Methods in Node.js:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '`http.createServer()` – HTTP Server create pannum.',
                            '`server.listen()` – Server start pannum.',
                            '`req.method` – Request method (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) identify pannum.',
                            '`req.url` – Request URL identify pannum.',
                            '`res.writeHead()` – Status code and headers set pannum.',
                            '`res.end()` – Response complete pannum.',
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
                            'HTTP Module is a built-in Node.js module used to create HTTP servers and handle client requests and responses.',
                            'We can build basic REST APIs using it without any external framework like Express.',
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
                            'HTTP Module enpathu Node.js-oda built-in module.',
                            'Idha use panni HTTP Server create pannalam; client requests receive panni, process panni, response send pannalam.',
                            'Express illamaye basic REST APIs build pannalam.',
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
                        text: 'Oru normal application-la frontend and backend communicate pannanum. For example, namma React Todo App-la user Todo list open pannumbodhu, frontend backend-ku `GET` request send pannum:',
                    },
                    {
                        type: 'heading',
                        text: 'Backend:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Request receive pannum.',
                            '`req.method` use panni request type check pannum.',
                            '`req.url` use panni endpoint identify pannum.',
                            'Required logic execute pannum.',
                            'Response-ah JSON format-la send pannum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Important point:** Node.js HTTP Module low-level module. Routing, middleware, validation madhiri features-ah namma manually handle pannanum; Express madhiri frameworks indha work-ah easier-ah make pannum.',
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
                        text: 'Express use pannama simple HTTP Server (`server.js`):',
                    },
                    {
                        type: 'code',
                        text: `const http = require("node:http");

        const server = http.createServer((req, res) => {
        if (req.url === "/todos" && req.method === "GET") {
            res.writeHead(200, {
            "Content-Type": "application/json",
            });

            res.end(
            JSON.stringify([
                { id: 1, title: "Learn Node.js" },
                { id: 2, title: "Learn HTTP Module" },
            ])
            );
        } else {
            res.writeHead(404, {
            "Content-Type": "application/json",
            });

            res.end(
            JSON.stringify({ message: "Route not found" })
            );
        }
        });

        server.listen(4000, () => {
        console.log("Server running on port 4000");
        });`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Run with `node server.js` and open `http://localhost:4000/todos` in browser:',
                    },
                    {
                        type: 'code',
                        text: `[
        {
            "id": 1,
            "title": "Learn Node.js"
        },
        {
            "id": 2,
            "title": "Learn HTTP Module"
        }
        ]`,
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
                        text: 'Namma GraphQL Todo App backend-la (`server/index.ts`) `createServer` from `node:http` and `createYoga` from `graphql-yoga` use pannirukkom:',
                    },
                    {
                        type: 'code',
                        text: `import { createServer } from "node:http";
        import { createYoga } from "graphql-yoga";

        // React + Apollo Client -> GraphQL Request -> Node HTTP Server (createServer)
        // -> GraphQL Yoga -> Resolvers + Prisma -> PostgreSQL Database`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`createServer()` HTTP Server create pannum.',
                            'GraphQL Yoga incoming HTTP requests-ah handle pannum.',
                            'Resolvers + Prisma moolama PostgreSQL database operations nadakkum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'So, namma existing Todo App-la HTTP Module already use pannirukkom.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-21',
        topicId: 'nodejs',
        title: 'Events Module (node:events) – EventEmitter',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Events Module enpathu Node.js-la irukkura built-in module. Idha use panni namma application-la custom events create pannalam; oru event trigger aagumbodhu, adhukku register pannirukkura callback function execute aagum.',
                            'Node.js-la idha handle panna `EventEmitter` class use pannuvom (e.g., user register, order place, payment success, file upload).',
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
                        text: 'EventEmitter use panradhoda main reasons:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Custom events create panna.',
                            'Event trigger aagumbodhu callback execute panna.',
                            'Different parts of application-ku communication provide panna.',
                            'Code coupling reduce panna.',
                            'Asynchronous event-based operations handle panna.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Example: Oru user register aana `userRegistered` event emit pannalam; welcome email, registration log, analytics listeners separate-ah run aagum.',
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
                        text: '`EventEmitter` flow indha diagram-la paarpom.',
                    },
                    {
                        type: 'image',
                        url: EventEmitterFlowImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Important EventEmitter Methods:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`on()` – Event listener register pannum.',
                            '`emit()` – Event trigger pannum.',
                            '`once()` – Event-ah one time mattum listen pannum.',
                            '`off()` – Listener remove pannum.',
                            '`removeAllListeners()` – All listeners remove pannum.',
                            '`listenerCount()` – Event-ku ethana listeners irukkunu count pannum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Important point: Node.js `EventEmitter` listeners default-ah synchronous order-la execute aagum; `emit()` call pannumbodhu registered listeners execute aagum.',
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
                            'EventEmitter is a built-in Node.js class used to create and handle custom events.',
                            'We can register listeners using on() and trigger events using emit().',
                            'It helps different parts of an application communicate without tight coupling.',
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
                            'EventEmitter enpathu Node.js-la custom events create and handle panna use panra class.',
                            '`on()` use panni listeners register pannuvom; `emit()` use panni event trigger pannuvom.',
                            'Idhu application components loosely coupled-ah irukka help pannum.',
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
                        text: 'Oru real-time example eduthuppom. Suppose namma application-la user register aaguranga, `userRegistered` event trigger aagumbodhu:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Listener 1 – Welcome email send pannum.',
                            'Listener 2 – Registration details log pannum.',
                            'Listener 3 – Analytics update pannum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Registration logic-ku indha three operations pathi theriyanum-nu avasiyam illa. Event emit pannina podhum, registered listeners execute aagum.',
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
                        text: `const EventEmitter = require("node:events");

        // Create EventEmitter instance
        const emitter = new EventEmitter();

        // Register event listener
        emitter.on("userRegistered", (user) => {
        console.log("Welcome email sent to:", user.name);
        });

        // Register another listener
        emitter.on("userRegistered", (user) => {
        console.log("User registration logged:", user.id);
        });

        // Trigger event
        emitter.emit("userRegistered", {
        id: 1,
        name: "Chandra",
        });`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `Welcome email sent to: Chandra
        User registration logged: 1`,
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Example: `once()`',
                    },
                    {
                        type: 'code',
                        text: `emitter.once("paymentSuccess", () => {
        console.log("Payment successful!");
        });

        emitter.emit("paymentSuccess");
        emitter.emit("paymentSuccess");`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `Payment successful!`,
                    },
                    {
                        type: 'paragraph',
                        text: '`once()` use pannirukkaradhala first time mattum listener execute aagum.',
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
                        text: 'Namma GraphQL Todo App-ah example-ah eduthuppom. Suppose user oru new Todo create pannuranga, database creation successful aana `todoCreated` event trigger pannalam:',
                    },
                    {
                        type: 'code',
                        text: `const EventEmitter = require("node:events");

        const todoEvents = new EventEmitter();

        // Listen for todo creation
        todoEvents.on("todoCreated", (todo) => {
        console.log("New todo created:", todo.title);
        });

        // After successful database creation,
        // trigger the event
        todoEvents.emit("todoCreated", {
        id: 1,
        title: "Learn Node.js",
        });`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Todo create aana activity log save pannalam.',
                            'Todo update aana audit log maintain pannalam.',
                            'Important events-ku notifications trigger pannalam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Idhu namma existing Todo App-la implement pannina feature illa; same Node.js process-kulla event communication-ku useful. Distributed services-kulla Redis Pub/Sub, RabbitMQ, or Kafka use pannalam.',
                    },
                ],
            },
        ],
    }),
];
