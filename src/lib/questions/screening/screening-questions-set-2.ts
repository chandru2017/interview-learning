import type { IQuestion } from '@/types';

import { createQuestion } from '@/lib/questions/create-question';

export const screeningQuestionsSet2: IQuestion[] = [
    createQuestion({
        id: 'screening-6',
        topicId: 'screening',
        title: 'Explain Design Pattern',
        difficulty: 'Advanced',
        status: 'in-progress',
        priority: 'medium',
        interviewAnswer: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'A design pattern is a proven, reusable solution to a common problem in software design. It is not finished code. It is a template for how to structure your code. Patterns are usually grouped into three types: creational (how objects are created), structural (how objects are combined), and behavioral (how objects communicate).',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**Singleton:** Only one instance of a class exists, like one shared app config.',
                            '**Observer:** An object notifies subscribers when its state changes, like an event listener.',
                            '**Factory:** A function creates the right object based on input, without the caller knowing the exact class.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**For example:** in React, the Observer idea is used in state management libraries, where components subscribe to a store and re-render when its data changes.',
                    },
                ],
            },
        ],
        interviewAnswer1: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Design pattern na common software problem-ku proven, reusable solution. Idhu finished code illa, code-ah structure panra oru template maathiri. 3 types irukku: creational (objects create panradhu), structural (objects-ah combine panradhu), behavioral (objects communicate panradhu).',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**Singleton:** Oru class-oda oru instate-dhaan irukkum, udhaaranama shared app config.',
                            '**Observer:** State maarumbodhu subscribers-ku notify aagum, event listener maathiri.',
                            '**Factory:** Input-ah vechu correct object-ah create pannum, caller exact class-ah therya vendiyadhillai.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**For example:** React-la Observer idea state management libraries-la use aagudhu. Components store-ah subscribe pannum, data maarumbodhu re-render aagum.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'screening-7',
        topicId: 'screening',
        title: 'Explain Webpack',
        difficulty: 'Advanced',
        status: 'in-progress',
        priority: 'medium',
        interviewAnswer: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Webpack is a module bundler. It takes your JavaScript, CSS, images, and other files, follows their imports, and combines them into a few optimized output files that the browser can load. It can also transform code, for example using Babel for modern JavaScript or loaders for TypeScript and CSS.',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**Entry:** The starting file, like index.js, from which Webpack finds all dependencies.',
                            '**Loaders:** Convert non-JavaScript files, like CSS or images, so they can be bundled.',
                            '**Plugins:** Do wider tasks, like minifying code or generating HTML.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**For example:** in a React app, Webpack bundles your components and libraries into one main.js file with code splitting, so each route loads only what it needs.',
                    },
                ],
            },
        ],
        interviewAnswer1: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Design pattern na common software problem-ku proven, reusable solution. Idhu finished code illa, code-ah structure panra oru template maathiri. 3 types irukku: creational (objects create panradhu), structural (objects-ah combine panradhu), behavioral (objects communicate panradhu).',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**Singleton:** Oru class-oda oru instate-dhaan irukkum, udhaaranama shared app config.',
                            '**Observer:** State maarumbodhu subscribers-ku notify aagum, event listener maathiri.',
                            '**Factory:** Input-ah vechu correct object-ah create pannum, caller exact class-ah therya vendiyadhillai.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**For example:** React-la Observer idea state management libraries-la use aagudhu. Components store-ah subscribe pannum, data maarumbodhu re-render aagum.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'screening-8',
        topicId: 'screening',
        title: 'Explain Web Accessibility',
        difficulty: 'Advanced',
        status: 'in-progress',
        priority: 'medium',
        interviewAnswer: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Web accessibility means building websites that people with disabilities can use, such as those who use screen readers, keyboards only, or need high contrast. It follows standards like WCAG, which are usually aimed at level AA.',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**Semantic HTML:** Use proper tags like button, nav, and label, so screen readers understand the page.',
                            '**Keyboard support:** Every action must work with the Tab and Enter keys, and focus must be visible.',
                            '**Alt text and contrast:** Images need meaningful alt text, and text must have enough color contrast to read easily.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**For example:** a login form with a label linked to each input and a visible focus outline can be used by a blind user with a screen reader and by someone using only a keyboard. A div styled as a button, without keyboard support, cannot.',
                    },
                ],
            },
        ],
        interviewAnswer1: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Web accessibility na disabled users-um website-ah use panna mudiyara maadhiri build panradhu. Screen reader, keyboard mattum use pannavanga, illa low vision ullavanga ellaarum inkkum adangum. WCAG standard follow pannuvaanga, usually AA level-ku.',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**Semantic HTML:** button, nav, label maadhiri correct tags use pannunga, screen reader page-ah purinjukkum.',
                            '**Keyboard support:** Ellaa action-um Tab, Enter-la work aaganum, focus visible-ah irukkanum.',
                            '**Alt text and contrast:** Images-ku alt text kudunga, text color contrast nalla irukkanum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**For example:** Login form-la ovvoru input-ku label link panni, focus outline visible-ah vechaa, screen reader user-um keyboard user-um use pannalam. Keyboard support illaatha div button-ah, avanga use panna mudiyaadhu.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'screening-9',
        topicId: 'screening',
        title: 'Explain Generator Functions',
        difficulty: 'Advanced',
        status: 'in-progress',
        priority: 'medium',
        interviewAnswer: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'A generator function is a special function that can pause and resume its execution. You declare it with `function*` and use yield to pause and return a value. Each time you call `next()` on it, it runs until the next `yield`.',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**Lazy evaluation:** Values are produced one at a time, only when requested, so it saves memory for large sequences.',
                            '**Two-way communication:** You can pass values back into the generator through next(value).',
                            '**Used in async code:** Before async/await, generators powered libraries like co and redux-saga.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**For example:** a generator can produce infinite IDs one by one: each call to next() returns the next ID, and it never builds the full list in memory.',
                    },
                ],
            },
        ],
        interviewAnswer1: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Generator function na oru special function. Adhu execution-ah pause pannidum, thirumba resume pannidum. `function*` nu declare pannuvom, yield use panni value return panni pause pannum. `next()` call panna, adutha `yield` varaikum odum.',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**Lazy evaluation:** Values ovvonnaa, theva pattappo mattum create aagum, so memory save aagum.',
                            '**Two-way communication:** `next(value)` moolama value-ah thirumba generator-kulla anuppalam.',
                            '**Async code-la use:** `async/await` varradhukku munnaadi, generators redux-saga maadhiri libraries-ku base aanadhu.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**For example:** Generator oru infinite ID sequence-ah ondru ondraa kodukkum. Ovvoru next() call-kum adutha ID kidaikum, full list memory-la build aagaadhu.',
                    },
                ],
            },
        ],
    }),
];
