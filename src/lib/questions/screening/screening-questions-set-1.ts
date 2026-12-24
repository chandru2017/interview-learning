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
                        type: 'paragraph',
                        text: 'SOLID is a set of 5 object-oriented design principles that make code easier to maintain and extend. Each letter stands for one principle:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '**S (Single Responsibility)**: A class should have only one reason to change.',
                            '**O (Open/Closed)**: Code should be open for extension but closed for modification.',
                            '**L (Liskov Substitution)**: A child class should work wherever its parent class is used.',
                            '**I (Interface Segregation)**: Make small, specific interfaces instead of one big interface.',
                            '**D (Dependency Inversion): Depend on abstractions, not on concrete classes.**',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**For example**, in a React app, a UserCard component that only displays user data follows Single Responsibility, while fetching that data is handled separately in a custom hook.',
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
                        text: 'SOLID na 5 object-oriented design principles. Code-ah easy-ah maintain pannavum, extend pannavum help pannum. Ovvoru letter-kum oru principle:',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '**S (Single Responsibility)**: Oru class-ku oru reason-la thaan change aagaNum.',
                            '**O (Open/Closed)**: Extension-ku open-ah irukanum, modification-ku closed-ah irukanum.',
                            '**L (Liskov Substitution)**: Child class, parent class use aagura edathula work aagaNum.',
                            '**I (Interface Segregation)**: Periya interface-ku bathila, chinna chinna specific interfaces kudunga.',
                            '**D (Dependency Inversion): Concrete class-ah illama abstraction-ah depend pannunga.**',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**For example**, React app-la UserCard component data-va display mattum pannuna, adhu Single Responsibility follow pannudhu. Data fetch-ah custom hook-la thani-ya handle pannuvom.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'screening-2',
        topicId: 'screening',
        title: 'Explain Core web vital',
        difficulty: 'Advanced',
        status: 'in-progress',
        priority: 'medium',
        interviewAnswer: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Core web vitals are metrics that measure user experience. There are three main ones',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'LCP (Largest Contentful Paint): Measures loading speed, It should be under 2.5 seconds',
                            'INP (Interaction to Next Paint): Measures How fast the page responds after a click or tap. It should be under 200 ms.',
                            'CLS (Cumulative Layout Shift): Measures visual stability. How much the content jumps around while the page loads. Good is under 0.1.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**For example:** if you open a news site and the article image loads in 1.8 seconds, LCP is good. But if an ad suddenly pushes the text down while you are reading, CLS is bad.',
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
                        text: 'Core Web Vitals na 3 Google metrics. Real user-ku page nalla irukunu check panradhukku.',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'LCP (Largest Contentful Paint): Main content evlo fast-ah load aagudhu. Good-na 2.5 seconds-kulla',
                            'INP (Interaction to Next Paint): Click or tap pannina udane page evlo fast-ah react aagudhu. Good-na 200 ms-kulla.',
                            'CLS (Cumulative Layout Shift): Page load aagum pothu content jump aagudha. Good-na 0.1-kulla.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**For example:** news site-la article image 1.8 seconds-la load aanaa, LCP good. Aana neenga padikkum podhu oru ad thiduernu text keela thallinaa, CLS bad.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'screening-3',
        topicId: 'screening',
        title: 'Explain Mono Rapo',
        difficulty: 'Advanced',
        status: 'in-progress',
        priority: 'medium',
        interviewAnswer: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'A monorepo is one Git repository that holds many related projects, such as several apps and shared libraries. Tools like Turborepo, Nx, or pnpm workspaces help manage them together.',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**Shared code:** Common code, like a UI library, lives in one place and all apps use it.',
                            '**Single change:** One pull request can update several apps at the same time.',
                            '**Trade-off:** The repo can grow large and builds can get slow, so caching and build tools are needed.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**For example:** a company has a customer website, an admin dashboard, and a shared Button component, all in one repo. When the team changes the Button, both apps get the update in one pull request.',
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
                        text: 'Monorepo na oru repository-la pala projects-a vechirukkura method. Udhaaranama, customer app, admin dashboard, shared UI library ellaam oru repo-la irukkum. Turborepo, Nx, pnpm workspaces maadhiri tools use panni ellaathaiyum manage pannuvaanga.',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**Shared code:** Common code-ah oru edathula vechu ella apps-um use pannalam.',
                            '**Single change:** One pull request can update several apps at the same time.',
                            '**Trade-off:** Repo periya aagum, build slow aagum, so caching tools thevai.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**For example:** Oru company-la customer website, admin dashboard, shared Button component ellaam oru repo-la irukku. Button-ah maathinaa, rendu apps-kum oru pull request-la update poidum.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'screening-4',
        topicId: 'screening',
        title: 'Explain Mono Rapo',
        difficulty: 'Advanced',
        status: 'in-progress',
        priority: 'medium',
        interviewAnswer: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'A monorepo is one Git repository that holds many related projects, such as several apps and shared libraries. Tools like Turborepo, Nx, or pnpm workspaces help manage them together.',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**Shared code:** Common code, like a UI library, lives in one place and all apps use it.',
                            '**Single change:** One pull request can update several apps at the same time.',
                            '**Trade-off:** The repo can grow large and builds can get slow, so caching and build tools are needed.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**For example:** a company has a customer website, an admin dashboard, and a shared Button component, all in one repo. When the team changes the Button, both apps get the update in one pull request.',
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
                        text: 'Monorepo na oru repository-la pala projects-a vechirukkura method. Udhaaranama, customer app, admin dashboard, shared UI library ellaam oru repo-la irukkum. Turborepo, Nx, pnpm workspaces maadhiri tools use panni ellaathaiyum manage pannuvaanga.',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**Shared code:** Common code-ah oru edathula vechu ella apps-um use pannalam.',
                            '**Single change:** One pull request can update several apps at the same time.',
                            '**Trade-off:** Repo periya aagum, build slow aagum, so caching tools thevai.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**For example:** Oru company-la customer website, admin dashboard, shared Button component ellaam oru repo-la irukku. Button-ah maathinaa, rendu apps-kum oru pull request-la update poidum.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'screening-5',
        topicId: 'screening',
        title: 'Explain Micro frontend architect',
        difficulty: 'Advanced',
        status: 'in-progress',
        priority: 'medium',
        interviewAnswer: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Micro frontend is an architecture where a large frontend is split into smaller, independent apps. Each team builds, deploys, and owns its own part, and the parts are combined into one user-facing site at runtime or build time.',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**Independent teams:** Each team can build and release its part without waiting for others.',
                            '**Tech flexibility:** Different parts can use different frameworks, though this should be limited for consistency.',
                            '**Trade-off:** Shared state, routing, and styling need extra care, and there is more setup overhead.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**For example:** an e-commerce site has a product catalog team, a cart team, and a checkout team. Each owns its micro frontend, and the shell app loads them into one page.',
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
                        text: 'Micro frontend na periya frontend-ah chinna, independent apps-ah split panra architecture. Ovvoru team-um thanakku sonna part-ah build, deploy, maintain pannum. Ellaam serndhu oru site-ah user-ku kaattum.',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**Independent teams:** Team oru thadava illama thanga part-ah release pannalam.',
                            '**Tech flexibility:** Vera vera parts-ku vera framework use pannalam, aana limit pannadhu nalla.',
                            '**Trade-off:** Shared state, routing, styling-ku extra care venum, setup-um kastam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**For example:** E-commerce site-la product catalog team, cart team, checkout team irukkum. Ovvoru team-oda micro frontend-ah shell app oru page-la load pannum.',
                    },
                ],
            },
        ],
    }),
];
