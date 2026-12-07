import type { IQuestion } from '@/types';

import { createQuestion } from '../create-question';

export const javascriptQuestionsSet8: IQuestion[] = [
    createQuestion({
        id: 'js-36',
        topicId: 'javascript',
        title: 'What are the ES6 features?',
        difficulty: 'Intermediate',
        status: 'in-progress',
        interviewAnswer1: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'ES6 (ECMAScript 2015) JavaScript oda biggest update. Idhula code ah short, clean, and easy to read ah ezhudha neraya new features add aachu. Modern JavaScript ah ES6 la irundhu dhaan start aachu nu solluvaanga.',
                            'Main features: let and const, arrow functions, template literals, destructuring, spread and rest operators, default parameters, classes, modules (import and export), Promises, Map and Set, Symbol, generators, and for...of loop.',
                            'Variables ku let and const, functions ku arrow functions and default parameters, strings ku template literals, data handling ku destructuring and spread and rest, OOP ku classes, code organization ku modules, async work ku Promises. Ippadi category wise sonna, remember panna easy.',
                            'Interview la ellaa features um list panna thevai illa. Most important 5 or 6 features oda example show pannunga: let and const, arrow functions, destructuring, spread and rest, Promises, modules.',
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
                        text: '**let and const**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`let` and `const` block scoped. `var` function scoped.',
                            '`let` value ah re-assign pannalam. `const` re-assign panna mudiyaadhu.',
                            'Both Temporal Dead Zone la irukkum, so declare panradhukku munnadi use panna ReferenceError varum.',
                            'Best practice: default ah `const` use pannunga. Value change aaganum na `let` use pannunga.',
                        ],
                    },
                    {
                        type: 'code',
                        text: `const PI = 3.14;
        let count = 0;
        count = 1; // OK
        // PI = 3.15; // TypeError

        if (true) {
        let blockScoped = "inside";
        }
        // console.log(blockScoped); // ReferenceError`,
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Arrow functions**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Short syntax. One expression na `{}` and `return` thevai illa.',
                            'Own `this` illa. Outer scope oda `this` ah use pannum (lexical this).',
                            'Own `arguments` illa. `new` use panni constructor ah use panna mudiyaadhu.',
                        ],
                    },
                    {
                        type: 'code',
                        text: `const add = (a, b) => a + b;
        const square = (n) => n * n;

        const user = {
        name: "Ravi",
        delayedHi() {
            setTimeout(() => console.log("Hi " + this.name), 100); // this = user
        },
        };
        user.delayedHi(); // "Hi Ravi"`,
                    },
                ],
            },
            {
                label: '3',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Template literals**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Backticks (`) use pannuvom.',
                            '`${}` kulla variable or expression ah directly add pannalam.',
                            'Multi-line strings support pannum.',
                        ],
                    },
                    {
                        type: 'code',
                        text: `const name = "Ravi";
        const age = 25;

        console.log(\`Hi \${name}, next year you will be \${age + 1}\`);
        // "Hi Ravi, next year you will be 26"

        const message = \`Line 1
        Line 2\`; // multi-line`,
                    },
                ],
            },
            {
                label: '4',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Destructuring**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Array or object la irundha values ah easy ah separate variables ah extract pannalam.',
                            'Array destructuring position paathu work aagum. Object destructuring key name paathu work aagum.',
                            'Default values, rename, and nested destructuring um support pannum.',
                            'Function parameters la um use pannalam.',
                        ],
                    },
                    {
                        type: 'code',
                        text: `// Array
        const [first, second] = [10, 20];

        // Object
        const user = { name: "Ravi", age: 25, city: "Pollachi" };
        const { name, age } = user;

        // Rename and default
        const { city: location, country = "India" } = user;
        console.log(location, country); // "Pollachi" "India"

        // Function parameters
        function greet({ name, age }) {
        console.log(name + " is " + age);
        }
        greet(user);

        // Swap values
        let a = 1, b = 2;
        [a, b] = [b, a];`,
                    },
                ],
            },
            {
                label: '5',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Spread and rest operators**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Same syntax (`...`), but opposite work. Spread expand pannum, rest collect pannum.',
                            'Spread: array copy, arrays merge, object update.',
                            'Rest: function parameters and destructuring la remaining values ah collect pannum.',
                        ],
                    },
                    {
                        type: 'code',
                        text: `const nums = [1, 2, 3];
        const more = [...nums, 4, 5]; // spread

        function sum(...numbers) {    // rest
        return numbers.reduce((a, b) => a + b, 0);
        }
        console.log(sum(...nums));    // 6`,
                    },
                ],
            },
            {
                label: '6',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Default parameters**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Argument pass pannala na, default value use aagum.',
                            'Default value `undefined` ku mattum work aagum. `null` pass panna default use aagaadhu.',
                            'Default value ah function call pannumbodhu evaluate aagum.',
                        ],
                    },
                    {
                        type: 'code',
                        text: `function greet(name = "Guest", greeting = "Hello") {
        return greeting + ", " + name;
        }

        console.log(greet());            // "Hello, Guest"
        console.log(greet("Ravi"));      // "Hello, Ravi"
        console.log(greet(null));        // "Hello, null" (null ku default use aagala)`,
                    },
                ],
            },
            {
                label: '7',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Classes**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`class` keyword oru cleaner syntax. Internally prototypal inheritance dhaan, so syntactic sugar.',
                            '`constructor` object create aagumbodhu run aagum.',
                            '`extends` and `super` use panni inheritance pannalam.',
                            'Static methods, getters, and setters support pannum.',
                        ],
                    },
                    {
                        type: 'code',
                        text: `class Person {
        constructor(name) {
            this.name = name;
        }

        greet() {
            return "Hi, I am " + this.name;
        }
        }

        class Student extends Person {
        constructor(name, course) {
            super(name);
            this.course = course;
        }

        study() {
            return this.name + " is studying " + this.course;
        }
        }

        const s = new Student("Ravi", "JavaScript");
        console.log(s.greet()); // "Hi, I am Ravi"
        console.log(s.study()); // "Ravi is studying JavaScript"`,
                    },
                ],
            },
            {
                label: '8',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Modules (import and export)**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Code ah multiple files ah split panni, organize pannalam.',
                            'Named export: one file la many exports. Import panna same name use pannanum, curly braces la.',
                            'Default export: one file ku one default. Import panna any name use pannalam.',
                            'Modules automatically strict mode la run aagum. Each module ku own scope irukku.',
                        ],
                    },
                    {
                        type: 'code',
                        text: `// math.js
        export const add = (a, b) => a + b;
        export const subtract = (a, b) => a - b;
        export default function multiply(a, b) {
        return a * b;
        }

        // app.js
        import multiply, { add, subtract } from "./math.js";

        console.log(add(2, 3));      // 5
        console.log(multiply(2, 3)); // 6`,
                    },
                ],
            },
            {
                label: '9',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Promises**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Async operation oda result (success or failure) ah represent pannum.',
                            'Three states: Pending, Fulfilled, Rejected.',
                            '`.then()`, `.catch()`, `.finally()` use pannalam. Callback hell ah avoid panna help pannum.',
                            'Later ES2017 la `async/await` add aachu, adhu Promises mela build aana syntax.',
                        ],
                    },
                    {
                        type: 'code',
                        text: `const getData = () =>
        new Promise((resolve, reject) => {
            setTimeout(() => resolve("Data received"), 1000);
        });

        getData()
        .then((data) => console.log(data))
        .catch((err) => console.log(err));`,
                    },
                ],
            },
            {
                label: '10',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Other important features**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`Map` and `Set`: Map la any type key use pannalam. Set la unique values mattum irukkum.',
                            '`WeakMap` and `WeakSet`: Objects ku weak reference hold pannum.',
                            '`Symbol`: Unique and immutable primitive value. Object property keys ku use pannalam.',
                            '`for...of`: Iterable (array, string, Map, Set) la values ah loop pannalam.',
                            'Generators (`function*`): `yield` use panni function ah pause and resume pannalam.',
                            'Enhanced object literals: shorthand property (`{ name }`), shorthand method, computed property names (`{ [key]: value }`).',
                            'New methods: `Array.find()`, `Array.findIndex()`, `Array.from()`, `Array.of()`, `Object.assign()`, `String.includes()`, `startsWith()`, `endsWith()`, `repeat()`.',
                        ],
                    },
                    {
                        type: 'code',
                        text: `// Enhanced object literals
        const name = "Ravi";
        const key = "age";

        const user = {
        name,                 // shorthand property
        greet() {},           // shorthand method
        [key]: 25,            // computed property
        };

        // Map and Set
        const set = new Set([1, 2, 2, 3]);
        console.log([...set]); // [1, 2, 3]

        const map = new Map([["a", 1]]);
        console.log(map.get("a")); // 1

        // for...of
        for (const ch of "Hi") {
        console.log(ch); // "H", "i"
        }

        // New methods
        console.log([1, 2, 3].find((n) => n > 1)); // 2
        console.log("hello".includes("ell"));       // true`,
                    },
                ],
            },
            {
                label: '11',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Real-world example: ES6 features together**',
                    },
                    {
                        type: 'paragraph',
                        text: 'Real project la ES6 features ah separate ah use pannaadhinga, together use pannuvom. Idhu oru small API data handling example.',
                    },
                    {
                        type: 'code',
                        text: `// api.js
        export const fetchUser = async (id) => {
        const response = await fetch(\`/api/users/\${id}\`);
        return response.json();
        };

        // app.js
        import { fetchUser } from "./api.js";

        const showUser = async (id, { showEmail = false } = {}) => {
        const { name, email, ...otherDetails } = await fetchUser(id);

        const info = { name, ...(showEmail && { email }) };
        console.log(\`User: \${info.name}\`, info, otherDetails);
        };

        showUser(1, { showEmail: true });`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`import` and `export` modules, `const` and arrow function, template literal, default parameter, destructuring, rest, and spread, ellaam one example la use aagudhu.',
                            'Idhu dhaan modern JavaScript code eppadi irukkum nu kaattum.',
                            'ES6 features ah together use panna, code short and clean ah irukkum.',
                        ],
                    },
                ],
            },
            {
                label: '12',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**ES6 vs later versions**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'ES6 (2015) la major features vandhuchu. After that every year small updates varudhu.',
                            'ES2016: `Array.includes()`, exponent operator (`**`).',
                            'ES2017: `async/await`, `Object.entries()`, `Object.values()`.',
                            'ES2018: Object spread and rest, `Promise.finally()`.',
                            'ES2020: Optional chaining (`?.`), nullish coalescing (`??`), `BigInt`, `Promise.allSettled()`.',
                            'ES2022: Class private fields (`#field`), top-level `await`, `Array.at()`.',
                            'Interviewer "ES6 features" nu kettaalum, neenga later features ah mention panna, extra impression kedaikkum.',
                        ],
                    },
                ],
            },
            {
                label: '13',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Interview tips**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Idha order la sollunga: what is ES6, main features category wise, 5 or 6 features example, later versions.',
                            '“ES6 2015 la vandha JavaScript oda major update. let and const, arrow functions, destructuring, spread and rest, classes, modules, Promises ellam ES6 features” nu kandippa sollunga. Idhu dhaan core point.',
                            'Ellaa features ah list pannaadhinga. Most important features ku short example kaattunga.',
                            'let and const, arrow functions (`this` behavior), and destructuring ku code example ready ah vechukonga. Interview la idha romba ketpaanga.',
                            'Classes syntactic sugar over prototypal inheritance nu mention pannunga. Idhu senior level answer.',
                            '`var` vs `let` vs `const` difference kettaa, answer ready ah irukkanum.',
                            'Idhu scope, `this`, prototypal inheritance, Promises, and immutability oda connect aagum, so adhayum sollunga.',
                            'Memory trick: “Variables, Functions, Strings, Data, Classes, Modules, Async”.',
                        ],
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'js-37',
        topicId: 'javascript',
        title: 'What are map, filter, and reduce?',
        difficulty: 'Advanced',
        status: 'in-progress',
        priority: 'medium',
        keyTopic: 'javascript-fundamentals',
        simpleExplanation: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'These are JavaScript array methods.',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '**map() –** Transforms every element.',
                            '**filter() –** Selects elements based on a condition.',
                            '**reduce() –** Combines elements into a single result.',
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
                            'Array data handle panna indha three methods romba useful.',
                            'map() – every item-ai process panni new array return pannum.',
                            'filter() – condition satisfy panra items mattum new array-la return pannum.',
                            'reduce() – array items-ai combine panni single result create pannum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Example-ah products list irundha, map use panni product names edukkalam. Filter use panni expensive products select pannalam. Reduce use panni total price calculate pannalam.',
                    },
                ],
            },
        ],
        seniorExplanation: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'These methods help us write clean and declarative code without manually managing loops.',
                            'They are commonly used for API data transformation, filtering lists and calculating totals.',
                        ],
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
                        text: `const prices = [100, 200, 300];

                            const updated = prices.map(price => price * 2);
                            const filtered = prices.filter(price => price > 100);
                            const total = prices.reduce((sum, price) => sum + price, 0);`,
                    },
                    {
                        type: 'bullets',
                        items: ['updated = [200, 400, 600]', 'filtered = [200, 300]', 'total = 600'],
                    },
                ],
            },
        ],
        realProjectExample: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: `In an application like Archer Review, I can use map() to display a list of courses, filter() to show courses based on a category, and reduce() to calculate totals.`,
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
                            'Map, filter, and reduce are JavaScript array methods.',
                            'Map transforms each element and returns a new array.',
                            'Filter returns a new array containing only elements that match a condition.',
                            'Reduce processes all elements and returns a single result, such as a total value.',
                            'I commonly use these methods to transform API data, filter records, and calculate values in React applications.',
                        ],
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'js-38',
        topicId: 'javascript',
        title: 'What are the different data types in JavaScript?',
        difficulty: 'Advanced',
        status: 'in-progress',
        priority: 'medium',
        keyTopic: 'javascript-fundamentals',
        thanglishExplanation: [
            {
                label: '1',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**What – Data Types na enna?**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'JavaScript-la data types na variable-la enna type of value store pannirukkom nu identify panna use aagum.',
                            'JavaScript-la total 8 main data types irukku.',
                            'Idhu rendu categories-ah divide pannuvom:',
                        ],
                    },
                    {
                        type: 'sub-items',
                        items: ['**1. Primitive Data Types.**', '**2. Non-Primitive Data Types.**'],
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Primitive Data Types**',
                    },
                    {
                        type: 'bullets',
                        items: ['Primitive data types total 7.'],
                    },
                    {
                        type: 'paragraph',
                        text: '**1. String**',
                    },
                    {
                        type: 'bullets',
                        items: ['Text values store panna use pannuvom.'],
                    },
                    {
                        type: 'code',
                        text: `let name = 'Chandra';`,
                    },
                    {
                        type: 'paragraph',
                        text: '**2. Number**',
                    },
                    {
                        type: 'bullets',
                        items: ['Integer and decimal values store panna use pannuvom.'],
                    },
                    {
                        type: 'code',
                        text: `let age = 35;
        let price = 99.50;`,
                    },
                    {
                        type: 'paragraph',
                        text: '**3. Boolean**',
                    },
                    {
                        type: 'bullets',
                        items: ['`true` or `false` values store pannum.'],
                    },
                    {
                        type: 'code',
                        text: `let isActive = true;`,
                    },
                    {
                        type: 'paragraph',
                        text: '**4. Undefined**',
                    },
                    {
                        type: 'bullets',
                        items: ['Variable declare panniruppom, aana value assign pannirukka maattom.'],
                    },
                    {
                        type: 'code',
                        text: `let city;
        console.log(city); // undefined`,
                    },
                    {
                        type: 'paragraph',
                        text: '**5. Null**',
                    },
                    {
                        type: 'bullets',
                        items: ['Intentionally empty value represent panna use pannuvom.'],
                    },
                    {
                        type: 'code',
                        text: `let user = null;`,
                    },
                    {
                        type: 'paragraph',
                        text: '**6. BigInt**',
                    },
                    {
                        type: 'bullets',
                        items: ['Very large integer values store panna use pannuvom.'],
                    },
                    {
                        type: 'code',
                        text: `let bigNumber = 12345678901234567890n;`,
                    },
                    {
                        type: 'paragraph',
                        text: '**7. Symbol**',
                    },
                    {
                        type: 'bullets',
                        items: ['Unique identifiers create panna use pannuvom.'],
                    },
                    {
                        type: 'code',
                        text: `let id = Symbol('id');`,
                    },
                ],
            },
            {
                label: '3',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Non-Primitive Data Types**',
                    },
                    {
                        type: 'paragraph',
                        text: '**1. Object**',
                    },
                    {
                        type: 'bullets',
                        items: ['Multiple key-value pairs store panna use pannuvom.'],
                    },
                    {
                        type: 'code',
                        text: `const user = {
        name: 'Chandra',
        age: 35
        };`,
                    },
                    {
                        type: 'paragraph',
                        text: '**2. Array**',
                    },
                    {
                        type: 'bullets',
                        items: ['Multiple values ordered collection-ah store panna use pannuvom.'],
                    },
                    {
                        type: 'code',
                        text: `const skills = ['React', 'JavaScript', 'Next.js'];`,
                    },
                    {
                        type: 'paragraph',
                        text: '**3. Function**',
                    },
                    {
                        type: 'bullets',
                        items: ['Reusable block of code create panna use pannuvom.'],
                    },
                    {
                        type: 'code',
                        text: `const greet = () => {
        return 'Hello';
        };`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Important: Array and Function are also objects in JavaScript. Technically, JavaScript-la 7 primitive types and 1 non-primitive type (Object) dhaan irukku. Array and Function are object subtypes.',
                        ],
                    },
                ],
            },
            {
                label: '4',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Primitive vs Non-Primitive**',
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Primitive vs Non-Primitive',
                            toolA: 'Aspect',
                            toolB: 'Primitive',
                            toolC: 'Non-Primitive',
                            comparison: [
                                {
                                    toolA: 'Values stored',
                                    toolB: 'Stores single values',
                                    toolC: 'Stores collections or complex values',
                                },
                                {
                                    toolA: 'Mutability',
                                    toolB: 'Immutable values',
                                    toolC: 'Objects can be modified',
                                },
                                {
                                    toolA: 'Copying',
                                    toolB: 'Copied by value',
                                    toolC: 'References are copied',
                                },
                                {
                                    toolA: 'Comparison',
                                    toolB: 'Compared by value',
                                    toolC: 'Objects compared by reference',
                                },
                                {
                                    toolA: 'Examples',
                                    toolB: 'String, Number, Boolean etc.',
                                    toolC: 'Object, Array, Function',
                                },
                            ],
                        },
                    },
                    {
                        type: 'paragraph',
                        text: '**Small Example:**',
                    },
                    {
                        type: 'code',
                        text: `// Primitive
        let a = 10;
        let b = a;

        b = 20;

        console.log(a); // 10

        // Non-Primitive
        const user1 = { name: 'John' };
        const user2 = user1;

        user2.name = 'David';

        console.log(user1.name); // David`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Explanation:**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Primitive-la `b`-ku separate value copy aagum.',
                            'Object-la `user2` and `user1` same object reference-ah point pannum.',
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
                            'JavaScript has two main categories of data types: Primitive and Non-Primitive.',
                            'Primitive data types include String, Number, Boolean, Undefined, Null, BigInt, and Symbol.',
                            'Non-Primitive data types include Object, Array, and Function.',
                            'Primitive values are copied by value, whereas objects are assigned and compared using references.',
                            'We use these data types to store and manage different kinds of information in our applications.',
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
                            'JavaScript-la two main categories of data types irukku: Primitive and Non-Primitive.',
                            'Primitive data types-la String, Number, Boolean, Undefined, Null, BigInt, and Symbol irukku.',
                            'Non-Primitive data types-la Object, Array, and Function irukku.',
                            'Primitive values copy by value aagum. Objects references moolama assign and compare aagum.',
                            'Application-la different types of information store and manage panna indha data types use pannuvom.',
                        ],
                    },
                ],
            },
        ],
        realProjectExample: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Real-world Example – Archer Review**',
                    },
                    {
                        type: 'bullets',
                        items: ['Namma student portal-la different data types use pannuvom:'],
                    },
                    {
                        type: 'code',
                        text: `const student = {
        name: 'John',                    // String
        age: 25,                         // Number
        isEnrolled: true,                // Boolean
        email: null,                     // Null
        phone: undefined,                // Undefined
        courses: ['NCLEX', 'PN'],        // Array
        profile: { city: 'Texas' }       // Object
        };`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Student name-ku String.',
                            'Age-ku Number.',
                            'Enrollment status-ku Boolean.',
                            'Course list-ku Array.',
                            'Student details-ku Object.',
                        ],
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'js-39',
        topicId: 'javascript',
        title: 'Difference between nullish coalescing (??) and logical OR (||).',
        difficulty: 'Advanced',
        status: 'in-progress',
        priority: 'low',
        keyTopic: 'javascript-fundamentals',
        thanglishExplanation: [
            {
                label: '1',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**What – Concept enna?**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Rendum JavaScript-la default value provide panna use pannuvom.',
                            'Aana rendu perukkum oru important difference irukku.',
                        ],
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**||** – Left side value falsy-ah irundha right side value return pannum.',
                            '**??** – Left side value null or undefined ah irundha mattum right side value return pannum.',
                        ],
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Logical OR (||)**',
                    },
                    {
                        type: 'bullets',
                        items: ['`||` operator falsy values-ah check pannum.', 'Falsy values-na:'],
                    },
                    {
                        type: 'sub-items',
                        items: ['`false`', '`0`', "`''` (empty string)", '`null`', '`undefined`', '`NaN`'],
                    },
                    {
                        type: 'paragraph',
                        text: '**Example:**',
                    },
                    {
                        type: 'code',
                        text: `const username = '';
        const result = username || 'Guest';

        console.log(result); // Guest`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Explanation:**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`username` empty string-ah irukku.',
                            'Empty string falsy value.',
                            'So `Guest` return aagum.',
                        ],
                    },
                ],
            },
            {
                label: '3',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Nullish Coalescing (??)**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`??` operator `null` and `undefined` mattum check pannum.',
                            '`0`, `false`, empty string ellam valid values-ah consider pannum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Example:**',
                    },
                    {
                        type: 'code',
                        text: `const count = 0;
        const result = count ?? 10;

        console.log(result); // 0`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Explanation:**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`count` value `0`.',
                            'Zero `null` or `undefined` illa.',
                            'So original value `0` return aagum.',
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
                            'Both nullish coalescing and logical OR are used to provide default values in JavaScript.',
                            'The main difference is that logical OR checks all falsy values like 0, false, empty string, null, and undefined.',
                            'But nullish coalescing only checks null and undefined. It treats 0, false, and empty string as valid values.',
                            'For example, when handling an exam attempt count, I prefer ?? because zero is a valid value and should not be replaced by the default value.',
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
                            'JavaScript-la nullish coalescing and logical OR rendu perum default values provide panna use pannuvom.',
                            'Main difference enna na, logical OR 0, false, empty string, null, undefined madhiri ella falsy values-ah check pannum.',
                            'Aana nullish coalescing null and undefined mattum check pannum. 0, false, empty string-ah valid values-ah consider pannum.',
                            'For example, exam attempt count handle pannumbodhu ?? prefer pannuven. Yenna zero oru valid value, adha default value replace panna koodadhu.',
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
                        text: '**Real-world Example – Archer Review**',
                    },
                    {
                        type: 'bullets',
                        items: ['Suppose student portal-la user exam attempt count maintain panrom.'],
                    },
                    {
                        type: 'code',
                        text: `const attemptCount = 0;

        // Using ||
        const attempts1 = attemptCount || 1;

        // Using ??
        const attempts2 = attemptCount ?? 1;

        console.log(attempts1); // 1
        console.log(attempts2); // 0`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Explanation:**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Student first time exam attempt pannumbodhu count `0` ah irukkalam.',
                            '`||` use pannina `1` return aagum. Idhu incorrect.',
                            '`??` use pannina original `0` preserve aagum.',
                            'So indha scenario-la `??` better choice.',
                        ],
                    },
                ],
            },
        ],
    }),
];
