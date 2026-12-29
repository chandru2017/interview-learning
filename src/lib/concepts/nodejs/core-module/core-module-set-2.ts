import type { IQuestion } from '@/types';

import { createQuestion } from '@/lib/questions/create-question';
import BufferFlowImg from '@/public/concept/nodejs/buffer-flow.png';
import StreamsFlowImg from '@/public/concept/nodejs/buffer-approach-flow.png';
import ReadableStreamsFlowImg from '@/public/concept/nodejs/readable-flow.png';
import WritableStreamsFlowImg from '@/public/concept/nodejs/writable-stream-flow.png';
import DuplexStreamsFlowImg from '@/public/concept/nodejs/duplex-stream-flow.png';
import TransformStreamsFlowImg from '@/public/concept/nodejs/transform-stream.png';
import PipeWorkingFlowImg from '@/public/concept/nodejs/pipe-working-flow.png';
import PipelineWorkingFlowImg from '@/public/concept/nodejs/pipeline-flow.png';

export const nodeCoreModuleConceptSet2: IQuestion[] = [
    createQuestion({
        id: 'node-js-22',
        topicId: 'nodejs',
        title: 'Buffer in Node.js',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Buffer enpathu Node.js-la binary data-ah handle panna use panra built-in functionality.',
                            'Normally JavaScript strings, numbers madhiri data-ah handle pannum; aana files, images, videos, audio and network data binary format-la irukkum. Indha binary data-ah temporarily memory-la store panni process panna Buffer use pannuvom.',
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
                        text: 'Buffer use panradhoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Binary data handle panna.',
                            'Files-ah efficiently read and write panna.',
                            'Network data process panna.',
                            'Images, videos and audio data handle panna.',
                            'Streams-oda data chunks-ah manage panna.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Important point: Buffer mainly binary data-ah handle pannum; Stream data transfer pannum. Rendum Node.js-la closely related concepts.',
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
                        text: 'Suppose namma oru image file-ah read panrom; image file binary data-ah irukkum, Node.js andha data-ah Buffer object-la store pannum.',
                    },
                    {
                        type: 'image',
                        url: BufferFlowImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Important Buffer Methods:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`Buffer.from()` – Existing data-la irundhu Buffer create pannum.',
                            '`Buffer.alloc()` – Specific size Buffer create panni zero-fill pannum.',
                            '`Buffer.allocUnsafe()` – Uninitialized Buffer allocate pannum.',
                            '`buffer.toString()` – Buffer-ah string-ah convert pannum.',
                            '`buffer.length` – Buffer size in bytes return pannum.',
                            '`Buffer.concat()` – Multiple Buffers-ah combine pannum.',
                            '`Buffer.isBuffer()` – Given value Buffer-ah check pannum.',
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
                            'Buffer is a built-in Node.js functionality used to handle binary data.',
                            'It stores data temporarily in memory and is commonly used for file operations, image processing, and network communication.',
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
                            'Buffer enpathu Node.js-la binary data handle panna use panra functionality.',
                            'Idhu data-ah memory-la temporarily store pannum.',
                            'File operations, image processing and network communication-la commonly use pannuvom.',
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
                        text: 'Normal JavaScript-la namma string and number madhiri data handle pannuvom, but image, video, audio files binary format-la irukkum. Oru image file-ah Node.js read pannumbodhu, adhu binary data-ah memory-la Buffer object-la store aagum:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Read pannalam.',
                            'String-ah convert pannalam.',
                            'Modify pannalam.',
                            'Network moolama send pannalam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Important: Buffer size bytes-la calculate aagum (for example, 5 bytes = 5 bytes of binary data).',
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
                        text: 'Example 1: Create Buffer',
                    },
                    {
                        type: 'code',
                        text: `const buffer = Buffer.from("Hello Node.js");

        console.log(buffer);
        console.log(buffer.toString());
        console.log(buffer.length);`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `<Buffer 48 65 6c 6c 6f 20 4e 6f 64 65 2e 6a 73>

        Hello Node.js

        13`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`Buffer.from()` string-ah Buffer-ah convert pannum.',
                            '`toString()` Buffer-ah readable string-ah convert pannum.',
                            '`length` total bytes return pannum.',
                        ],
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Example 2: Buffer Allocation',
                    },
                    {
                        type: 'code',
                        text: `const buffer = Buffer.alloc(5);

        buffer.write("Hello");

        console.log(buffer);
        console.log(buffer.toString());`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `<Buffer 48 65 6c 6c 6f>

        Hello`,
                    },
                    {
                        type: 'paragraph',
                        text: '`Buffer.alloc(5)` 5 bytes allocate pannum; initially ellame zero-filled-ah irukkum.',
                    },
                ],
            },
            {
                label: '3',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Example 3: Combine Buffers',
                    },
                    {
                        type: 'code',
                        text: `const first = Buffer.from("Hello ");
        const second = Buffer.from("Node.js");

        const result = Buffer.concat([first, second]);

        console.log(result.toString());`,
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
        ],
        realProjectExample: [
            {
                label: '1',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Namma GraphQL Todo App-ah example-ah eduthuppom. Suppose future-la user profile image upload feature implement panrom, binary data Buffer-la receive aagum:',
                    },
                    {
                        type: 'code',
                        text: `const fs = require("node:fs/promises");

        async function saveImage(buffer) {
        await fs.writeFile("profile-image.png", buffer);
        }`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Inga `buffer` parameter-la image binary data receive aagum; `fs.writeFile()` adhai file-ah save pannum. Idhu possible implementation example; namma existing Todo App-la image upload feature implement pannala.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Security note: Real application-la image type, file size, content validation and storage permissions check pannanum.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-23',
        topicId: 'nodejs',
        title: 'Streams in Node.js',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Streams enpathu Node.js-la data-ah small chunks-ah read and write panna use panra mechanism.',
                            'Normally oru large file-ah complete-ah memory-la load pannitu process pannalam; aana file size perusa irundha memory usage adhigamaagum. Adhukku badhila Streams use panni data-ah small chunks-ah process pannalam.',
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
                        text: 'Streams use panradhoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Large files efficiently process panna.',
                            'Memory usage reduce panna.',
                            'Data-ah continuous-ah process panna.',
                            'File upload and download handle panna.',
                            'Network communication improve panna.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Buffer vs Stream:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Buffer: Data-ah memory-la store pannum; entire data available aagalam; large files-ku memory usage adhigamaagalam.',
                            'Stream: Data-ah chunks-ah process pannum; data gradually process aagum; large files-ku memory efficient.',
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
                        text: 'Suppose namma 1 GB video file-ah read panrom; Stream approach-la file small chunks-ah read aagum.',
                    },
                    {
                        type: 'image',
                        url: StreamsFlowImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Types of Streams:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Readable – Data read panna.',
                            'Writable – Data write panna.',
                            'Duplex – Read and write rendu-me panna.',
                            'Transform – Read pannura data-ah modify panni write panna.',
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
                            'Streams in Node.js are used to process data in small chunks instead of loading the entire data into memory.',
                            'They are useful for handling large files, file uploads, downloads, and network communication.',
                            'Streams help reduce memory usage and improve efficiency.',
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
                            'Streams enpathu Node.js-la data-ah small chunks-ah process panna use panra mechanism.',
                            'Entire file-ah memory-la load pannama, gradually read and write pannalam.',
                            'Large files handle pannumbodhu memory usage reduce panna useful-ah irukkum.',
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
                        text: 'Oru simple example eduthuppom. Suppose namma application-la 1 GB video file irukku; Streams use pannina:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'File small chunks-ah divide aagum.',
                            'First chunk read aagum.',
                            'Andha chunk process aagum.',
                            'Next chunk read aagum.',
                            'Ippadi complete file process aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Important: Streams always fixed-size chunks use pannum-nu illa; chunk size and data flow implementation-ah poruthu vary aagum.',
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
                        text: 'Example: Read a file using Stream (`sample.txt`)',
                    },
                    {
                        type: 'code',
                        text: `const fs = require("node:fs");

        const readableStream = fs.createReadStream(
        "sample.txt",
        { encoding: "utf8" }
        );

        readableStream.on("data", (chunk) => {
        console.log("Received chunk:");
        console.log(chunk);
        });

        readableStream.on("end", () => {
        console.log("File reading completed");
        });

        readableStream.on("error", (err) => {
        console.log("Error:", err.message);
        });`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`createReadStream()` file read panna Readable Stream create pannum.',
                            '`data` event trigger aagumbodhu chunk receive pannuvom.',
                            '`end` event file reading complete aana trigger aagum.',
                            '`error` event error occur aana trigger aagum.',
                        ],
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Example: Write using Stream (`output.txt`)',
                    },
                    {
                        type: 'code',
                        text: `const fs = require("node:fs");

        const writableStream = fs.createWriteStream(
        "output.txt"
        );

        writableStream.write("Hello Node.js\\n");
        writableStream.write("Learning Streams\\n");

        writableStream.end();

        writableStream.on("finish", () => {
        console.log("File writing completed");
        });`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Idhu `output.txt` file create panni data write pannum.',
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
                        text: 'Namma GraphQL Todo App-ah example-ah eduthuppom. Suppose future-la Todo application-la user-ku large report download feature implement panrom:',
                    },
                    {
                        type: 'code',
                        text: `const fs = require("node:fs");

        const stream = fs.createReadStream("report.csv");

        stream.pipe(res);`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`createReadStream()` report file-ah chunks-ah read pannum.',
                            '`pipe()` read pannura data-ah response-ku transfer pannum.',
                            'Client gradual-ah file data receive pannum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Idhu possible implementation example; namma existing Todo App-la report download feature implement pannala.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-24',
        topicId: 'nodejs',
        title: 'Readable and Writable Streams',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Node.js-la Streams-oda two important types dhaan Readable Stream and Writable Stream.',
                            'Readable Stream: Data-ah source-la irundhu read panna use pannuvom (e.g., file read, HTTP request receive, video file read).',
                            'Writable Stream: Data-ah destination-ku write panna use pannuvom (e.g., file create panni write, HTTP response send, transfer to another destination).',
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
                        text: 'Readable and Writable Streams use panradhoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Large files efficiently read and write panna.',
                            'Entire data-ah memory-la load panna avoid panna.',
                            'File upload and download handle panna.',
                            'HTTP request and response handle panna.',
                            'Data transfer performance improve panna.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Simple difference: Readable = Data read pannum; Writable = Data write pannum.',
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
                        text: 'Readable Stream Flow.',
                    },
                    {
                        type: 'image',
                        url: ReadableStreamsFlowImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Readable Stream source-la irundhu data-ah chunks-ah read panni application-ku provide pannum.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Writable Stream Flow',
                    },
                    {
                        type: 'image',
                        url: WritableStreamsFlowImg,
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Important Methods and Events.',
                            toolA: 'Readable Stream',
                            toolB: 'Writable Stream',
                            comparison: [
                                {
                                    toolA: 'createReadStream()',
                                    toolB: 'createWriteStream()',
                                },
                                {
                                    toolA: '`data` event',
                                    toolB: '`drain` event',
                                },
                                {
                                    toolA: '`read()`',
                                    toolB: '`write()`',
                                },
                                {
                                    toolA: '`pause()`',
                                    toolB: '`end()`',
                                },
                                {
                                    toolA: '`resume()`',
                                    toolB: '`destroy()`',
                                },
                            ],
                        },
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Readable Stream-la `end` event trigger aagum when reading completes.',
                            'Writable Stream-la `finish` event trigger aagum when all written data is flushed and the stream ends.',
                            '`error` event rendu streams-layum handle pannanum.',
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
                            'Readable Streams are used to read data in chunks from a source. Writable Streams are used to write data in chunks to a destination.',
                            'They help us handle large files efficiently without loading everything into memory.',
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
                            'Readable Stream use panni source-la irundhu data-ah chunks-ah read pannuvom.',
                            'Writable Stream use panni destination-ku data-ah chunks-ah write pannuvom.',
                            'Idhu large files handle pannumbodhu memory usage reduce panna help pannum.',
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
                        text: 'Oru simple file copy example eduthuppom (`sample.txt` -> `output.txt`):',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Readable Stream source file-ah read pannum.',
                            'Data small chunks-ah varum.',
                            'Writable Stream andha chunks-ah receive pannum.',
                            'Destination file-la data write aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Remember: Readable = Source-la irundhu data varum; Writable = Destination-ku data pogum.',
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
                        text: 'Example: Readable Stream',
                    },
                    {
                        type: 'code',
                        text: `const fs = require("node:fs");

        const readable = fs.createReadStream(
        "sample.txt",
        { encoding: "utf8" }
        );

        readable.on("data", (chunk) => {
        console.log("Received:", chunk);
        });

        readable.on("end", () => {
        console.log("Reading completed");
        });

        readable.on("error", (err) => {
        console.log(err.message);
        });`,
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Example: Writable Stream',
                    },
                    {
                        type: 'code',
                        text: `const fs = require("node:fs");

        const writable = fs.createWriteStream("output.txt");

        writable.write("Hello Node.js\\n");
        writable.write("Learning Streams\\n");

        writable.end();

        writable.on("finish", () => {
        console.log("Writing completed");
        });

        writable.on("error", (err) => {
        console.log(err.message);
        });`,
                    },
                ],
            },
            {
                label: '3',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Example: Readable + Writable Together (`pipe()`)',
                    },
                    {
                        type: 'code',
                        text: `const fs = require("node:fs");

        const readable = fs.createReadStream("sample.txt");
        const writable = fs.createWriteStream("output.txt");

        readable.pipe(writable);

        writable.on("finish", () => {
        console.log("File copied successfully");
        });

        readable.on("error", console.error);
        writable.on("error", console.error);`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Inga `pipe()` readable stream-la irundhu writable stream-ku data transfer pannum.',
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
                        text: 'Namma GraphQL Todo App-ah example-ah eduthuppom. Suppose future-la user-ku large CSV report download feature implement panrom:',
                    },
                    {
                        type: 'code',
                        text: `const fs = require("node:fs");

        const readable = fs.createReadStream("todos-report.csv");

        readable.pipe(res);`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Readable Stream CSV file-ah read pannum.',
                            '`pipe()` data-ah HTTP response-ku transfer pannum.',
                            'User report-ah download pannalam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Idhu possible implementation example; namma existing Todo App-la implement pannina feature illa. Important concept – Backpressure: destination slow-ah irundha source fast-ah data send pannama control pannum; `pipe()` backpressure-ah automatically handle panna help pannum.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-25',
        topicId: 'nodejs',
        title: 'Duplex and Transform Streams in Node.js',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Node.js-la Streams-ku two more important types irukku: Duplex Stream and Transform Stream.',
                            'Duplex Stream: Oru stream-la data read and write rendu-me panna mudiyum (e.g., TCP network socket, client-server communication).',
                            'Transform Stream: Idhu Duplex Stream-oda special type; data-ah read pannumbodhu modify or transform panni output-ah write pannum (e.g., compression, encryption, text conversion).',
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
                        text: '**Duplex Stream use panradhoda reasons:**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Two-way communication handle panna.',
                            'Same connection-la data send and receive panna.',
                            'Network communication manage panna.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Transform Stream use panradhoda reasons:**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Data processing and compression panna.',
                            'Data encryption and decryption panna.',
                            'Data format convert panna.',
                            'Large data-ah chunks-ah process pannumbodhu transformation panna.',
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
                        text: 'Duplex Stream-la input and output independent-ah work aagum',
                    },
                    {
                        type: 'image',
                        url: DuplexStreamsFlowImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Transform Stream input-ah receive panni modify panni output send pannum.',
                    },
                    {
                        type: 'image',
                        url: TransformStreamsFlowImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Four Types of Streams – Quick Comparison:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Readable – Data read panna.',
                            'Writable – Data write panna.',
                            'Duplex – Data read and write panna.',
                            'Transform – Data read, modify and write panna.',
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
                            'A Duplex Stream supports both reading and writing data.',
                            'A Transform Stream is a special type of Duplex Stream that modifies data while processing it.',
                            'They are commonly used for network communication, compression, and data transformation.',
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
                            'Duplex Stream use panni data-ah read and write rendu-me pannalam.',
                            'Transform Stream oru special Duplex Stream; input data-ah receive panni modify panni output-ah send pannum.',
                            'Network communication and data compression-la use pannuvom.',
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
                        text: 'Duplex Stream: Client and server same connection-la message send and receive pannum (two-way transfer).',
                    },
                    {
                        type: 'paragraph',
                        text: 'Transform Stream: Input `hello node.js` -> modify -> output `HELLO NODE.JS`.',
                    },
                    {
                        type: 'bullets',
                        items: ['Duplex = Read + Write.', 'Transform = Read + Modify + Write.'],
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
                        text: 'Example 1: Duplex Stream',
                    },
                    {
                        type: 'code',
                        text: `const { Duplex } = require("node:stream");

        const duplex = new Duplex({
        read() {},

        write(chunk, encoding, callback) {
            console.log("Received:", chunk.toString());
            callback();
        },
        });

        duplex.on("data", (chunk) => {
        console.log("Output:", chunk.toString());
        });

        duplex.push("Hello from Readable side");

        duplex.write("Hello from Writable side");

        duplex.push(null);
        duplex.end();`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`read()` – Readable side implement pannuvom.',
                            '`write()` – Writable side implement pannuvom.',
                            '`push()` – Readable side-ku data provide pannum.',
                            '`duplex.write()` – Writable side-ku data send pannum.',
                        ],
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Example 2: Transform Stream',
                    },
                    {
                        type: 'code',
                        text: `const { Transform } = require("node:stream");

        const upperCaseStream = new Transform({
        transform(chunk, encoding, callback) {
            const result = chunk.toString().toUpperCase();

            callback(null, result);
        },
        });

        upperCaseStream.on("data", (chunk) => {
        console.log(chunk.toString());
        });

        upperCaseStream.write("hello node.js");

        upperCaseStream.end();`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Output:',
                    },
                    {
                        type: 'code',
                        text: `HELLO NODE.JS`,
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
                        text: 'Namma GraphQL Todo App-ah example-ah eduthuppom. Suppose future-la large CSV report-ah uppercase-ah transform panni export panrom:',
                    },
                    {
                        type: 'code',
                        text: `const fs = require("node:fs");
        const { Transform } = require("node:stream");

        const upperCaseStream = new Transform({
        transform(chunk, encoding, callback) {
            callback(null, chunk.toString().toUpperCase());
        },
        });

        fs.createReadStream("todos.csv")
        .pipe(upperCaseStream)
        .pipe(fs.createWriteStream("todos-output.csv"));`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Readable Stream `todos.csv` file-ah read pannum.',
                            'Transform Stream data-ah uppercase-ah convert pannum.',
                            'Writable Stream modified data-ah `todos-output.csv`-la save pannum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Idhu possible implementation example; namma existing Todo App-la implement pannala. Real CSV processing-la chunk boundaries and quoted fields-ah carefully handle pannanum.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'node-js-26',
        topicId: 'nodejs',
        title: 'Pipe and Pipeline in Node.js',
        difficulty: 'Intermediate',
        status: 'in-progress',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'Node.js-la `pipe()` and `pipeline()` rendu methods-um Streams-ah connect panni data transfer panna use aagum.',
                            '`pipe()` – Oru Readable Stream-la irundhu data-va Writable Stream-ku transfer pannum.',
                            '`pipeline()` – Multiple streams-ah connect panni, error handling and stream cleanup-ah better-ah manage pannum.',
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
                        text: '`pipe()` and `pipeline()` use panradhoda main reasons:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Large files-ah memory-la full-ah load pannaama process pannalam.',
                            'Readable and Writable Streams connect pannalam.',
                            'Backpressure-ah handle pannalam.',
                            'Multiple streams connect panni data transform pannalam.',
                            '`pipeline()` use pannina errors and cleanup better-ah handle pannalam.',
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
                        text: '**pipe() working flows.**',
                    },
                    {
                        type: 'image',
                        url: PipeWorkingFlowImg,
                    },
                    {
                        type: 'paragraph',
                        text: 'Readable Stream data-va chunks-ah read pannum. pipe() andha chunks-ah Writable Stream-ku send pannum.',
                    },
                    {
                        type: 'paragraph',
                        text: '**pipe() Example:**',
                    },
                    {
                        type: 'code',
                        text: `const fs = require("node:fs");

                            const readable = fs.createReadStream("input.txt");
                            const writable = fs.createWriteStream("output.txt");

                            readable.pipe(writable);`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Intha example-la:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '`input.txt` read pannuvom.',
                            'Data chunks-ah read aagum.',
                            '`pipe()` chunks-ah output.txt-ku transfer pannum.',
                            'File copy complete aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Important:** `pipe()` backpressure-ah handle pannum. Aana ella streams-oda errors and cleanup-ah automatically manage pannathu.',
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**pipeline() working flows.**',
                    },
                    {
                        type: 'paragraph',
                        text: 'Ippo multiple streams connect pannanumna pipeline() use pannalam.',
                    },
                    {
                        type: 'image',
                        url: PipelineWorkingFlowImg,
                    },
                    {
                        type: 'paragraph',
                        text: '**pipeline() Example:**',
                    },
                    {
                        type: 'code',
                        text: `const fs = require("node:fs");
                            const { Transform } = require("node:stream");
                            const { pipeline } = require("node:stream/promises");

                            const upperCase = new Transform({
                            transform(chunk, encoding, callback) {
                                callback(null, chunk.toString().toUpperCase());
                            }
                            });

                            async function processFile() {
                            await pipeline(
                                fs.createReadStream("input.txt"),
                                upperCase,
                                fs.createWriteStream("output.txt")
                            );

                            console.log("File processing completed");
                            }

                            processFile().catch(console.error);`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Intha example-la:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '`input.txt` read pannuvom.',
                            'Transform Stream text-ah uppercase-ah convert pannum.',
                            'Writable Stream output-ah save pannum.',
                            'pipeline() complete aana Promise resolve aagum.',
                            'Error vantha Promise reject aagum; connected streams cleanup-um better-ah handle pannum.',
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
                            'Pipe connects a readable stream to a writable stream and transfers data in chunks.',
                            'Pipeline is useful when connecting multiple streams because it handles errors and cleanup more safely.',
                            'I prefer pipeline for production code.',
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
                            'Pipe readable stream and writable stream-ah connect panni data transfer pannum.',
                            'Pipeline multiple streams-ah connect pannum; error handling and cleanup better-ah manage pannum.',
                            'Production code-la pipeline prefer pannuvom.',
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
                            '`pipe()` na one stream-la irundhu another stream-ku data transfer pannurathu.',
                            '`pipeline()` na multiple streams-ah connect panni complete process-ah manage pannurathu.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Rendume backpressure handle pannum. Aana `pipeline()` error vandha connected streams-ah destroy panni cleanup better-ah handle pannum.',
                    },
                ],
            },
        ],
        simpleExample: [
            {
                label: '',
                blocks: [
                    {
                        type: 'table',
                        content: {
                            title: 'pipe() vs pipeline()',
                            toolA: 'pipe()',
                            toolB: 'pipeline()',
                            comparison: [
                                {
                                    toolA: 'Streams connect pannum',
                                    toolB: 'Multiple streams connect pannum',
                                },
                                {
                                    toolA: 'Backpressure handle pannum',
                                    toolB: 'Backpressure handle pannum',
                                },
                                {
                                    toolA: 'Error handling manual-ah manage pannanum',
                                    toolB: 'Errors propagate aagum',
                                },
                                {
                                    toolA: 'Cleanup manual-ah manage pannanum',
                                    toolB: 'Cleanup better-ah handle pannum',
                                },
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
                        text: 'Namma GraphQL Todo App-la future-la large Todo CSV export feature implement pannina, `pipeline` use pannalam:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Database-la irundhu Todo records fetch pannuvom.',
                            'Records-ah CSV format-ku transform pannuvom.',
                            'CSV data-va response stream-ku send pannuvom.',
                            'User file-ah download pannalam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Ithu hypothetical enhancement; current Todo project-la CSV export pipeline implement pannala.',
                    },
                ],
            },
        ],
    }),
];
