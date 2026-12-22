import type { IQuestion } from '@/types';

import { createQuestion } from '@/lib/questions/create-question';

export const screeningQuestionsSet1: IQuestion[] = [
    createQuestion({
        id: 'screening-1',
        topicId: 'screening',
        title: 'Explain SOLID Principal',
        difficulty: 'Advanced',
        status: 'in-progress',
        priority: 'medium',
        simpleExplanation: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'SOLID na 5 design principles. Code-a clean-aa, easy-aa maintain pannalam, easy-aa test pannalam, bug kammiya varum nu help pannum.',
                            'Oru component or class-ku oru clear responsibility irukkanum, puthu feature add pannum pothu existing code-a romba modify panna koodathu.',
                        ],
                    },
                ],
            },
        ],
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'SOLID-a Robert C. Martin (Uncle Bob) introduce pannaar. Letters ellam oru principle-a kaattum:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '**S** - Single Responsibility Principle (SRP)',
                            '**O** - Open/Closed Principle (OCP)',
                            '**L** - Liskov Substitution Principle (LSP)',
                            '**I** - Interface Segregation Principle (ISP)',
                            '**D** - Dependency Inversion Principle (DIP)',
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
                        type: 'bullets',
                        items: [
                            'Code readable-aa irukkum, new developers easy-aa understand pannuvaanga.',
                            'Maintenance easy. Oru place change panna, motham app break aagaadhu.',
                            'Unit testing easy, because each part independent-aa irukkum.',
                            'Team-la parallel-aa work panna mudiyum.',
                            'Big project-la scalability kidaikkum.',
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
                        type: 'bullets',
                        items: [
                            '**S - Single Responsibility:** Oru component/module-ku oru reason mattum thaan change aagum. Example: UI render pannum component, API call pannum logic rendu separate-aa irukkanum.',
                            '**O - Open/Closed:** Code extend panna open-aa irukkanum, but existing code-a modify panna closed-aa irukkanum. New feature vandha, puthu code add pannu, old code-a touch pannaadhe.',
                            '**L - Liskov Substitution:** Child class/component, parent-oda place-la use aagum pothu behavior maaravey koodaadhu. Parent-a replace panna app correct-aa work aaganum.',
                            '**I - Interface Segregation:** Oru component-ku thevaiyillaatha props or methods-a force pannaadhe. Big interface-a chinna chinna interfaces-aa split pannu.',
                            '**D - Dependency Inversion:** High-level code low-level detail-a directly depend pannakkoodaadhu. Both abstraction (interface/props/context) mela depend aaganum. Example: component direct-aa fetch call pannaadhu, service inject pannu.',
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
                        text: 'Oru e-commerce app-la Product Card component irukku, adhu different product types-a display pannanum (physical, digital, subscription).',
                    },
                    {
                        type: 'code',
                        text: `
                        // Open/Closed Principle use panni: 
                        // Each renderer is a separate module. Adding a new type = adding a new entry.
                        const priceRenderers = {
                        physical: (product) => <span>{product.price} + shipping</span>,
                        digital: (product) => <span>{product.price} (instant download)</span>,
                        subscription: (product) => <span>{product.price}/month</span>,
                        };

                        function ProductCard({ product }) {
                        const renderPrice = priceRenderers[product.type];
                        return (
                            <div className="card">
                            <h3>{product.name}</h3>
                            {renderPrice(product)}
                            </div>
                        );
                        }

                        `,
                    },
                    {
                        type: 'paragraph',
                        text: 'Puthu product type "bundle" vandha, ProductCard-ah touch panna thevai illa. Indha mapping-la oru puthu entry add panna podhum. Idhu dhaan OCP-oda real-world usage.',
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
                            'SOLID principles are five object-oriented design principles that help us write maintainable, scalable, and testable code.',
                            'In frontend, I apply them mainly by keeping components focused on a single responsibility, separating UI from data fetching logic, and using props or context to depend on abstractions rather than concrete implementations.',
                            'This makes features easier to extend without breaking existing code.',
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
                            'SOLID principles na, maintainable, scalable, testable code ezhudha help pannra 5 object-oriented design principles.',
                            '**Frontend-la naan mainly ithai use pannuven:** component-ah single responsibility-oda vachukkuven, UI-ah data fetching logic-la irundhu separate pannuven, props or context moolam abstraction-la depend pannuven.',
                            'Idhunaala puthu feature add pannum pothu existing code break aagaama irukkum.',
                        ],
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'screening-2',
        topicId: 'screening',
        title: 'Explain SOLID Principal',
        difficulty: 'Advanced',
        status: 'in-progress',
        priority: 'medium',
        simpleExplanation: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'SOLID na 5 design principles. Code-a clean-aa, easy-aa maintain pannalam, easy-aa test pannalam, bug kammiya varum nu help pannum.',
                            'Oru component or class-ku oru clear responsibility irukkanum, puthu feature add pannum pothu existing code-a romba modify panna koodathu.',
                        ],
                    },
                ],
            },
        ],
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'SOLID-a Robert C. Martin (Uncle Bob) introduce pannaar. Letters ellam oru principle-a kaattum:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '**S** - Single Responsibility Principle (SRP)',
                            '**O** - Open/Closed Principle (OCP)',
                            '**L** - Liskov Substitution Principle (LSP)',
                            '**I** - Interface Segregation Principle (ISP)',
                            '**D** - Dependency Inversion Principle (DIP)',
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
                        type: 'bullets',
                        items: [
                            'Code readable-aa irukkum, new developers easy-aa understand pannuvaanga.',
                            'Maintenance easy. Oru place change panna, motham app break aagaadhu.',
                            'Unit testing easy, because each part independent-aa irukkum.',
                            'Team-la parallel-aa work panna mudiyum.',
                            'Big project-la scalability kidaikkum.',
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
                        type: 'bullets',
                        items: [
                            '**S - Single Responsibility:** Oru component/module-ku oru reason mattum thaan change aagum. Example: UI render pannum component, API call pannum logic rendu separate-aa irukkanum.',
                            '**O - Open/Closed:** Code extend panna open-aa irukkanum, but existing code-a modify panna closed-aa irukkanum. New feature vandha, puthu code add pannu, old code-a touch pannaadhe.',
                            '**L - Liskov Substitution:** Child class/component, parent-oda place-la use aagum pothu behavior maaravey koodaadhu. Parent-a replace panna app correct-aa work aaganum.',
                            '**I - Interface Segregation:** Oru component-ku thevaiyillaatha props or methods-a force pannaadhe. Big interface-a chinna chinna interfaces-aa split pannu.',
                            '**D - Dependency Inversion:** High-level code low-level detail-a directly depend pannakkoodaadhu. Both abstraction (interface/props/context) mela depend aaganum. Example: component direct-aa fetch call pannaadhu, service inject pannu.',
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
                        text: 'Oru e-commerce app-la Product Card component irukku, adhu different product types-a display pannanum (physical, digital, subscription).',
                    },
                    {
                        type: 'code',
                        text: `
                        // Open/Closed Principle use panni: 
                        // Each renderer is a separate module. Adding a new type = adding a new entry.
                        const priceRenderers = {
                        physical: (product) => <span>{product.price} + shipping</span>,
                        digital: (product) => <span>{product.price} (instant download)</span>,
                        subscription: (product) => <span>{product.price}/month</span>,
                        };

                        function ProductCard({ product }) {
                        const renderPrice = priceRenderers[product.type];
                        return (
                            <div className="card">
                            <h3>{product.name}</h3>
                            {renderPrice(product)}
                            </div>
                        );
                        }

                        `,
                    },
                    {
                        type: 'paragraph',
                        text: 'Puthu product type "bundle" vandha, ProductCard-ah touch panna thevai illa. Indha mapping-la oru puthu entry add panna podhum. Idhu dhaan OCP-oda real-world usage.',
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
                            'SOLID principles are five object-oriented design principles that help us write maintainable, scalable, and testable code.',
                            'In frontend, I apply them mainly by keeping components focused on a single responsibility, separating UI from data fetching logic, and using props or context to depend on abstractions rather than concrete implementations.',
                            'This makes features easier to extend without breaking existing code.',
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
                            'SOLID principles na, maintainable, scalable, testable code ezhudha help pannra 5 object-oriented design principles.',
                            '**Frontend-la naan mainly ithai use pannuven:** component-ah single responsibility-oda vachukkuven, UI-ah data fetching logic-la irundhu separate pannuven, props or context moolam abstraction-la depend pannuven.',
                            'Idhunaala puthu feature add pannum pothu existing code break aagaama irukkum.',
                        ],
                    },
                ],
            },
        ],
    }),
];
