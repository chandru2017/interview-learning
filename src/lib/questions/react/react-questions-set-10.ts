import type { IQuestion } from '@/types';

import { createQuestion } from '../create-question';

export const reactQuestionsSet10: IQuestion[] = [
    createQuestion({
        id: 're-46',
        topicId: 'react',
        title: 'Which React components have you primarily worked on in your projects?',
        difficulty: 'Advanced',
        status: 'in-progress',
        priority: 'low',
        simpleExplanation: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'I have mainly worked on reusable and functional React components.',
                            'I have developed common UI components like buttons, inputs, dropdowns, modals, tables, and form components.',
                            'I have also worked on complex components like dashboards, data tables, filters, search, pagination, and multi-step forms.',
                            'I focus on component reusability, maintainability, performance, and accessibility.',
                            'I have also created shared components to maintain a consistent UI across different modules.',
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
                            'I have primarily worked on reusable UI components, form components, data-driven components, and complex business components.',
                            'For example, I have developed buttons, inputs, dropdowns, modals, tables, dashboards, filters, pagination, and multi-step forms.',
                            'I focus on building reusable and maintainable components. I also consider performance and accessibility while developing React components.',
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
                            'Main-ah reusable UI components, form components, data-driven components, and complex business components-la work pannirukken.',
                            'For example, buttons, inputs, dropdowns, modals, tables, dashboards, filters, pagination, and multi-step forms develop pannirukken.',
                            'Components reusable-ah and maintainable-ah irukkura maari develop pannuven. Performance and accessibility-um consider pannuven.',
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
                        text: 'React projects-la different types of components work panniruppen.',
                    },
                    {
                        type: 'paragraph',
                        text: '**1. Common UI Components**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Button',
                            'Input fields',
                            'Dropdowns',
                            'Checkbox and Radio buttons',
                            'Modal and Dialog',
                            'Cards',
                            'Tooltips',
                        ],
                    },
                    {
                        type: 'bullets',
                        items: ['Ithu common components. Multiple pages-la reuse pannalam.'],
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**2. Form Components**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Login and Registration forms',
                            'Validation',
                            'Multi-step forms',
                            'Dynamic form fields',
                        ],
                    },
                    {
                        type: 'bullets',
                        items: ['User input handle pannavum, validation implement pannavum use pannuvom.'],
                    },
                ],
            },
            {
                label: '3',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**3. Data-driven Components**',
                    },
                    {
                        type: 'sub-items',
                        items: ['Tables', 'Search and Filters', 'Sorting', 'Pagination', 'Dashboard widgets'],
                    },
                    {
                        type: 'bullets',
                        items: ['API-la irundhu varra data-va display and manage panna use pannuvom.'],
                    },
                ],
            },
            {
                label: '4',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**4. Complex Business Components**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Student dashboards',
                            'Course listing',
                            'Progress tracking',
                            'Video player interfaces',
                            'User profile sections',
                        ],
                    },
                    {
                        type: 'bullets',
                        items: ['Ithu project business requirements based on develop pannura components.'],
                    },
                ],
            },
            {
                label: '5',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Small Code Example – Reusable Button Component**',
                    },
                    {
                        type: 'code',
                        text: `const Button = ({ children, onClick, variant = "primary" }) => {
        return (
            <button
            className={\`btn btn-\${variant}\`}
            onClick={onClick}
            >
            {children}
            </button>
        );
        };`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Usage:**',
                    },
                    {
                        type: 'code',
                        text: `<Button onClick={handleSubmit}>Submit</Button>
        <Button variant="secondary">Cancel</Button>`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Explanation:**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Oru common `Button` component create panni, different pages-la different props pass panni reuse pannalam.',
                        ],
                    },
                ],
            },
        ],
        speakingPractice: [
            {
                label: '',
                blocks: [
                    {
                        type: 'keywords',
                        items: ['form system', 'useForm', 'validation', 'field components', 'reusable'],
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 're-47',
        topicId: 'react',
        title: 'What are the use cases of useRef other than accessing DOM elements?',
        difficulty: 'Advanced',
        status: 'in-progress',
        priority: 'low',
        simpleExplanation: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'I have mainly worked on reusable and functional React components.',
                            'I have developed common UI components like buttons, inputs, dropdowns, modals, tables, and form components.',
                            'I have also worked on complex components like dashboards, data tables, filters, search, pagination, and multi-step forms.',
                            'I focus on component reusability, maintainability, performance, and accessibility.',
                            'I have also created shared components to maintain a consistent UI across different modules.',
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
                            'useRef is not only used for accessing DOM elements. I mainly use it to store mutable values without triggering re-renders.',
                            'It is also useful for storing previous state values, timer IDs, API request references, and WebSocket instances.',
                            'The important point is that updating ref.current does not cause a component re-render.',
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
                            'useRef DOM elements access panna mattum use aagathu. Re-render trigger aagama mutable values store panna use pannuvom.',
                            'Previous state values, timer IDs, API request references, and WebSocket instances store pannavum use pannalam.',
                            'Important point enna na, ref.current update aana component re-render aagadhu.',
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
                        text: '`useRef` use pannurathoda main purpose DOM elements access pannurathu mattum illa. DOM access illama kooda different use cases irukku.',
                    },
                    {
                        type: 'paragraph',
                        text: '**1. Store Mutable Values**',
                    },
                    {
                        type: 'bullets',
                        items: ['Oru value-va store pannalam. Andha value change aana component re-render aagadhu.'],
                    },
                    {
                        type: 'paragraph',
                        text: '**2. Store Previous State**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Previous render-la irundha state value-va store panni, current value-oda compare pannalam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**3. Store Timer IDs**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`setTimeout` and `setInterval` return pannura timer ID-ah store pannalam. Later `clearTimeout` or `clearInterval` use panni stop pannalam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**4. Prevent Re-render**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Frequent-ah update aagura values-ah `useRef`-la store pannalam. Ref value update aana React component re-render aagadhu.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**5. Store External References**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'WebSocket connections, request controllers, or third-party library instances maadhiri values-ah store pannalam.',
                        ],
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Small Code Example – Store Previous State**',
                    },
                    {
                        type: 'code',
                        text: `const [count, setCount] = useState(0);
        const previousCount = useRef(count);

        useEffect(() => {
        previousCount.current = count;
        }, [count]);

        return (
        <div>
            <p>Current: {count}</p>
            <p>Previous: {previousCount.current}</p>
            <button onClick={() => setCount(count + 1)}>
            Increment
            </button>
        </div>
        );`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Explanation:**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`useRef` previous count value-ah preserve pannum. Current count change aagumbodhu previous value update aagum.',
                        ],
                    },
                ],
            },
        ],
        speakingPractice: [
            {
                label: '',
                blocks: [
                    {
                        type: 'keywords',
                        items: ['form system', 'useForm', 'validation', 'field components', 'reusable'],
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 're-48',
        topicId: 'react',
        title: 'What is the cleanup function inside useEffect?',
        difficulty: 'Advanced',
        status: 'in-progress',
        priority: 'low',
        simpleExplanation: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'I have mainly worked on reusable and functional React components.',
                            'I have developed common UI components like buttons, inputs, dropdowns, modals, tables, and form components.',
                            'I have also worked on complex components like dashboards, data tables, filters, search, pagination, and multi-step forms.',
                            'I focus on component reusability, maintainability, performance, and accessibility.',
                            'I have also created shared components to maintain a consistent UI across different modules.',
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
                            'The cleanup function in useEffect is used to clean up side effects when they are no longer needed.',
                            'It runs before the effect executes again when dependencies change, and also when the component unmounts.',
                            'I commonly use it to clear timers, remove event listeners, and cancel API requests. It helps prevent memory leaks and unwanted behavior.',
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
                            'useEffect-la cleanup function side effects thevai illadha time-la clean panna use pannuvom.',
                            'Dependencies change aagumbodhu next effect run aagurathukku munnaadi cleanup execute aagum. Component unmount aagumbodhum cleanup execute aagum.',
                            'Timers clear panna, event listeners remove panna, API requests cancel panna use pannuvom. Ithu memory leaks and unwanted behavior avoid panna help pannum.',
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
                        text: '`useEffect`-la cleanup function na, namma create pannina resources or side effects-ah properly clean panna use pannuvom.',
                    },
                    {
                        type: 'paragraph',
                        text: '**Example-ku:**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '`setInterval` create pannirukkom.',
                            'Event listener add pannirukkom.',
                            'WebSocket connection establish pannirukkom.',
                        ],
                    },
                    {
                        type: 'bullets',
                        items: ['Itha properly stop or remove pannalana unwanted behavior and memory leaks varalaam.'],
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**When does cleanup run?**',
                    },
                    {
                        type: 'bullets',
                        items: ['Cleanup function two important situations-la run aagum:'],
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**Before re-running the effect:** Dependency value change aagumbodhu, previous cleanup first run aagum. Athukku appuram new effect run aagum.',
                            '**When component unmounts:** Component UI-lendhu remove aagumbodhu cleanup run aagum.',
                        ],
                    },
                ],
            },
            {
                label: '3',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Why do we need cleanup?**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Memory leaks avoid panna.',
                            'Duplicate event listeners avoid panna.',
                            'Unwanted API requests cancel panna.',
                            'Timers and intervals stop panna.',
                        ],
                    },
                ],
            },
            {
                label: '4',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Small Code Example 1 – Clear Interval**',
                    },
                    {
                        type: 'code',
                        text: `useEffect(() => {
        const timer = setInterval(() => {
            console.log("Timer running");
        }, 1000);

        return () => {
            clearInterval(timer);
        };
        }, []);`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Explanation:**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Component mount aagumbodhu `setInterval` start aagum.',
                            'Component unmount aagumbodhu cleanup function execute aagi interval stop aagum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Small Code Example 2 – Remove Event Listener**',
                    },
                    {
                        type: 'code',
                        text: `useEffect(() => {
        const handleResize = () => {
            console.log(window.innerWidth);
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
        }, []);`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Explanation:**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Component mount aagumbodhu event listener add aagum. Component unmount aagumbodhu andha listener remove aagum.',
                        ],
                    },
                ],
            },
        ],
        speakingPractice: [
            {
                label: '',
                blocks: [
                    {
                        type: 'keywords',
                        items: ['form system', 'useForm', 'validation', 'field components', 'reusable'],
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 're-49',
        topicId: 'react',
        title: 'Suppose your application has no internet connection for 30 minutes and cannot communicate with the backend. How would you perform CRUD operations on a large amount of data?',
        difficulty: 'Advanced',
        status: 'in-progress',
        priority: 'low',
        interviewAnswer: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'I would implement an offline-first architecture using IndexedDB.',
                            'When the internet is unavailable, I would perform CRUD operations locally and maintain a sync queue to track pending changes.',
                            'For large datasets, I would use batch processing instead of sending individual API requests.',
                            'Once the connection is restored, I would synchronize the pending changes with the backend.',
                            'I would also handle conflicts, retries, and duplicate requests to maintain data consistency.',
                            'This approach allows users to continue working even without an internet connection.',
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
                            'Naan IndexedDB use panni offline-first architecture implement pannuven.',
                            'Internet illadha time-la local database-la CRUD operations perform panni, pending changes-ah track panna sync queue maintain pannuven.',
                            'Large datasets handle panna individual API requests avoid panni batch processing use pannuven.',
                            'Internet connection restore aana pending changes-ah backend-oda synchronize pannuven.',
                            'Data consistency maintain panna conflict resolution, retry mechanism, and duplicate request handling implement pannuven.',
                            'Indha approach use pannina internet illama kooda users application-la continue work panna mudiyum.',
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
                        text: 'Indha scenario-la application 30 minutes internet illama irukku. Backend communicate panna mudiyadhu. But user application-la data create, update, delete panna mudiyanum. Idhukku Offline-First Architecture implement pannuven.',
                    },
                    {
                        type: 'paragraph',
                        text: '**1. IndexedDB – Local Database**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Browser-la large amount of data store panna IndexedDB use pannuvom.',
                            'Internet illadha time-layum data access pannalam.',
                            'CRUD operations local database-la perform pannalam.',
                            '`localStorage` vida IndexedDB large structured data-ku suitable.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**2. Sync Queue – Pending Operations**',
                    },
                    {
                        type: 'bullets',
                        items: ['User offline-la perform pannura operations-ah sync queue-la maintain pannuven.'],
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**Create** → New record add pannurathu.',
                            '**Update** → Existing record modify pannurathu.',
                            '**Delete** → Record delete pannurathu.',
                        ],
                    },
                    {
                        type: 'bullets',
                        items: ['Indha operations backend-ku innum sync aagala nu track pannuvom.'],
                    },
                    {
                        type: 'paragraph',
                        text: '**3. Batch Processing**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Large amount of data irukkumbodhu one-by-one API requests send panna avoid pannuven.',
                            'Multiple records-ah batches-ah divide pannuvom.',
                            'Oru batch-ku limited number of records send pannuvom.',
                            'Backend response success aana next batch process pannuvom.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**4. Background Synchronization**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Internet connection restore aana pending changes backend-ku sync pannuvom.',
                            'Network status detect pannuvom.',
                            'Pending operations retrieve pannuvom.',
                            'Batch-wise API requests send pannuvom.',
                            'Successful operations-ah sync queue-lendhu remove pannuvom.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**5. Conflict Resolution**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Offline-la user update pannina same record-ah, meanwhile another user backend-la update pannirukkalaam. Indha situation-la conflict handling important.',
                        ],
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Last-write-wins using version or timestamp.',
                            'Server-side validation.',
                            'Important data-na manual conflict resolution.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**6. Retry Mechanism**',
                    },
                    {
                        type: 'bullets',
                        items: ['Network thirumba fail aana:'],
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Failed operations queue-la retain pannuvom.',
                            'Exponential backoff use panni retry pannuvom.',
                            'Duplicate requests avoid panna idempotency keys use pannuvom.',
                        ],
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Small Code Example – IndexedDB + Sync Queue Concept**',
                    },
                    {
                        type: 'paragraph',
                        text: '**Simplified example:**',
                    },
                    {
                        type: 'code',
                        text: `const saveOfflineData = async (record) => {
        await db.records.put(record);

        await db.syncQueue.add({
            id: crypto.randomUUID(),
            type: "CREATE",
            recordId: record.id,
            payload: record,
            status: "PENDING"
        });
        };`,
                    },
                    {
                        type: 'paragraph',
                        text: '**When internet is restored:**',
                    },
                    {
                        type: 'code',
                        text: `const syncPendingData = async () => {
        const pendingItems = await db.syncQueue
            .where("status")
            .equals("PENDING")
            .toArray();

        const batchSize = 100;

        for (let i = 0; i < pendingItems.length; i += batchSize) {
            const batch = pendingItems.slice(i, i + batchSize);

            try {
            await api.sync(batch);

            await db.syncQueue.bulkDelete(
                batch.map((item) => item.id)
            );
            } catch (error) {
            console.error("Sync failed:", error);
            break;
            }
        }
        };`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Explanation:**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'IndexedDB-la records and pending operations store pannuvom.',
                            'Internet restore aana pending queue retrieve pannuvom.',
                            '100 records per batch backend-ku send pannuvom.',
                            'Success aana synced operations delete pannuvom.',
                            'Failure aana queue-la retain panni later retry pannuvom.',
                            'Note: This is a simplified example. Production implementation-la CREATE, UPDATE, DELETE operations, transaction handling, idempotency, and conflict resolution separately handle pannanum.',
                        ],
                    },
                ],
            },
        ],
        speakingPractice: [
            {
                label: '',
                blocks: [
                    {
                        type: 'keywords',
                        items: ['form system', 'useForm', 'validation', 'field components', 'reusable'],
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 're-50',
        topicId: 'react',
        title: 'What are Fragments in React, and why are they used?',
        difficulty: 'Advanced',
        status: 'in-progress',
        priority: 'low',
        simpleExplanation: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'I have mainly worked on reusable and functional React components.',
                            'I have developed common UI components like buttons, inputs, dropdowns, modals, tables, and form components.',
                            'I have also worked on complex components like dashboards, data tables, filters, search, pagination, and multi-step forms.',
                            'I focus on component reusability, maintainability, performance, and accessibility.',
                            'I have also created shared components to maintain a consistent UI across different modules.',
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
                            'I would implement an offline-first architecture using IndexedDB.',
                            'When the internet is unavailable, I would perform CRUD operations locally and maintain a sync queue to track pending changes.',
                            'For large datasets, I would use batch processing instead of sending individual API requests.',
                            'Once the connection is restored, I would synchronize the pending changes with the backend.',
                            'I would also handle conflicts, retries, and duplicate requests to maintain data consistency.',
                            'This approach allows users to continue working even without an internet connection.',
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
                            'Naan IndexedDB use panni offline-first architecture implement pannuven.',
                            'Internet illadha time-la local database-la CRUD operations perform panni, pending changes-ah track panna sync queue maintain pannuven.',
                            'Large datasets handle panna individual API requests avoid panni batch processing use pannuven.',
                            'Internet connection restore aana pending changes-ah backend-oda synchronize pannuven.',
                            'Data consistency maintain panna conflict resolution, retry mechanism, and duplicate request handling implement pannuven.',
                            'Indha approach use pannina internet illama kooda users application-la continue work panna mudiyum.',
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
                        text: 'Indha scenario-la application 30 minutes internet illama irukku. Backend communicate panna mudiyadhu. But user application-la data create, update, delete panna mudiyanum. Idhukku Offline-First Architecture implement pannuven.',
                    },
                    {
                        type: 'paragraph',
                        text: '**1. IndexedDB – Local Database**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Browser-la large amount of data store panna IndexedDB use pannuvom.',
                            'Internet illadha time-layum data access pannalam.',
                            'CRUD operations local database-la perform pannalam.',
                            '`localStorage` vida IndexedDB large structured data-ku suitable.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**2. Sync Queue – Pending Operations**',
                    },
                    {
                        type: 'bullets',
                        items: ['User offline-la perform pannura operations-ah sync queue-la maintain pannuven.'],
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**Create** → New record add pannurathu.',
                            '**Update** → Existing record modify pannurathu.',
                            '**Delete** → Record delete pannurathu.',
                        ],
                    },
                    {
                        type: 'bullets',
                        items: ['Indha operations backend-ku innum sync aagala nu track pannuvom.'],
                    },
                    {
                        type: 'paragraph',
                        text: '**3. Batch Processing**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Large amount of data irukkumbodhu one-by-one API requests send panna avoid pannuven.',
                            'Multiple records-ah batches-ah divide pannuvom.',
                            'Oru batch-ku limited number of records send pannuvom.',
                            'Backend response success aana next batch process pannuvom.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**4. Background Synchronization**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Internet connection restore aana pending changes backend-ku sync pannuvom.',
                            'Network status detect pannuvom.',
                            'Pending operations retrieve pannuvom.',
                            'Batch-wise API requests send pannuvom.',
                            'Successful operations-ah sync queue-lendhu remove pannuvom.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**5. Conflict Resolution**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Offline-la user update pannina same record-ah, meanwhile another user backend-la update pannirukkalaam. Indha situation-la conflict handling important.',
                        ],
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Last-write-wins using version or timestamp.',
                            'Server-side validation.',
                            'Important data-na manual conflict resolution.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**6. Retry Mechanism**',
                    },
                    {
                        type: 'bullets',
                        items: ['Network thirumba fail aana:'],
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Failed operations queue-la retain pannuvom.',
                            'Exponential backoff use panni retry pannuvom.',
                            'Duplicate requests avoid panna idempotency keys use pannuvom.',
                        ],
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Small Code Example – IndexedDB + Sync Queue Concept**',
                    },
                    {
                        type: 'paragraph',
                        text: '**Simplified example:**',
                    },
                    {
                        type: 'code',
                        text: `const saveOfflineData = async (record) => {
        await db.records.put(record);

        await db.syncQueue.add({
            id: crypto.randomUUID(),
            type: "CREATE",
            recordId: record.id,
            payload: record,
            status: "PENDING"
        });
        };`,
                    },
                    {
                        type: 'paragraph',
                        text: '**When internet is restored:**',
                    },
                    {
                        type: 'code',
                        text: `const syncPendingData = async () => {
        const pendingItems = await db.syncQueue
            .where("status")
            .equals("PENDING")
            .toArray();

        const batchSize = 100;

        for (let i = 0; i < pendingItems.length; i += batchSize) {
            const batch = pendingItems.slice(i, i + batchSize);

            try {
            await api.sync(batch);

            await db.syncQueue.bulkDelete(
                batch.map((item) => item.id)
            );
            } catch (error) {
            console.error("Sync failed:", error);
            break;
            }
        }
        };`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Explanation:**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'IndexedDB-la records and pending operations store pannuvom.',
                            'Internet restore aana pending queue retrieve pannuvom.',
                            '100 records per batch backend-ku send pannuvom.',
                            'Success aana synced operations delete pannuvom.',
                            'Failure aana queue-la retain panni later retry pannuvom.',
                            'Note: This is a simplified example. Production implementation-la CREATE, UPDATE, DELETE operations, transaction handling, idempotency, and conflict resolution separately handle pannanum.',
                        ],
                    },
                ],
            },
        ],
        speakingPractice: [
            {
                label: '',
                blocks: [
                    {
                        type: 'keywords',
                        items: ['form system', 'useForm', 'validation', 'field components', 'reusable'],
                    },
                ],
            },
        ],
    }),
];
