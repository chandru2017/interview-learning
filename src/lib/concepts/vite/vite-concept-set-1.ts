import type { IQuestion } from '@/types';

import { createQuestion } from '@/lib/questions/create-question';

export const viteConceptSet1: IQuestion[] = [
    createQuestion({
        id: 'vite-1',
        topicId: 'vite',
        title: 'Why is Vite fast? (Native ESM in dev, esbuild pre-bundling, Rollup for production.)',
        difficulty: 'Intermediate',
        status: 'in-progress',
        priority: 'medium',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**What – Concept enna?**',
                    },
                    {
                        type: 'bullets',
                        items: ['Vite fast-ah irukkarathukku three main reasons irukku:'],
                    },
                    {
                        type: 'heading',
                        text: 'Key Reasons:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Native ES Modules (ESM) – Development time-la browser-ku modules direct-ah serve pannum.',
                            'esbuild Pre-bundling – Dependencies-ah fast-ah pre-bundle pannum.',
                            'Rollup – Production build time-la application files-ah optimize panni bundle pannum.',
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
                        text: '**Why – Itha yen use panrom?**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Pazhaya tool-ana Webpack dev server start aaga romba time edukkum, pinnadi code change panninaalum browser update aaga konjam wait pannanum.',
                        ],
                    },
                    {
                        type: 'heading',
                        text: 'Vite-la:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Dev server instant-a start aagum',
                            'Hot Module Replacement (HMR) fast-a irukkum, save panna udane screen update aagum',
                            'Production build optimized-a irukkum, small bundle kidaikkum',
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
                        type: 'paragraph',
                        text: '**How – Idhu eppadi work aagudhu?**',
                    },
                    {
                        type: 'bullets',
                        items: ['Vite-oda speed-ku 3 main reason irukku:'],
                    },
                    {
                        type: 'heading',
                        text: '1. Dev-la Native ESM',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Browser-ae import / export statements-ai puriyum (native ES Modules).',
                            'So Vite whole app-ai bundle pannadhu. Browser edhu venumo, angaye on-demand file-ai serve pannum.',
                            'Idhunaala start time romba kammi.',
                        ],
                    },
                    {
                        type: 'heading',
                        text: '2. Dependencies-ku esbuild Pre-bundling',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'node_modules la irukka libraries (lodash, react maari) romba chinna files-ah irukkum. Idhu browser-ku slow.',
                            'So Vite esbuild use panni idha oru bundle-ah convert pannum.',
                            'esbuild Go language-la ezhudhapattadhu, so romba fast. Result-ai cache pannum, next time innum fast.',
                        ],
                    },
                    {
                        type: 'heading',
                        text: '3. Production-ku Rollup',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Deploy pannum pothu Vite Rollup use pannum.',
                            'Idhu tree-shaking (use aagaadha code remove), code splitting (chinna chunks-a split), minification panni optimized build tharum.',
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
                            'Vite is a modern frontend build tool. Its speed comes from two main things.',
                            'In development, it uses native ES modules, so the browser loads files on demand instead of Vite bundling the entire app upfront. This makes server startup and HMR almost instant.',
                            'For dependencies, it uses esbuild, which is written in Go, to pre-bundle them very quickly and cache the result.',
                            'For production, it uses Rollup for tree-shaking, code splitting, and minification to generate optimized bundles.',
                            'So in short, Vite avoids unnecessary work during development and uses fast tools for the heavy lifting.',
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
                            'Vite oru modern frontend build tool. Idhoda speed-ku rendu main reason irukku.',
                            'Development-la native ES modules use pannuvom, so browser edhu venumo andha file-ai mattum on-demand-a load pannum. Whole app-ai upfront bundle panna vendiyadhu illa. Idhunaala server start aagradhum HMR-um almost instant-a irukkum.',
                            'Dependencies-ku esbuild use pannuvom. Idhu Go language-la ezhudhapattadhu, so romba fast-a pre-bundle panni cache pannum.',
                            'Production-ku Rollup use pannuvom, idhu tree-shaking, code splitting, minification panni optimized bundles tharum.',
                            'Short-a sollanum na, Vite development-la unnecessary work-ai skip pannum, heavy work-ai fast tools-ku kudukkum.',
                        ],
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'vite-2',
        topicId: 'vite',
        title: 'Vite vs Webpack',
        difficulty: 'Intermediate',
        status: 'in-progress',
        priority: 'medium',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**What – Concept enna?**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Webpack oru module bundler. Project-la irukka JS, CSS, images ellathaiyum oru chinna build file-a (bundle) convert pannum. Romba varushama use aagura, mature tool.',
                            'Vite oru frontend build tool and dev server. Idhuvum same velai dhaan pannum, aana development-la veru maari work pannum. Evan You create pannaar.',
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
                        text: '**Why – Ethukku use pannanum?**',
                    },
                    {
                        type: 'heading',
                        text: 'Webpack:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Romba mature, plugins and loaders niraya irukku',
                            'Complex custom setup venum na flexible-a configure pannalaam',
                            'Legacy projects-la already use aagudhu',
                        ],
                    },
                    {
                        type: 'heading',
                        text: 'Vite:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Dev server romba fast-a start aagum',
                            'Save panna udane browser update aagum (HMR fast)',
                            'Setup simple, config kammi',
                            'New projects-ku default choice aagiduchu',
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
                        type: 'paragraph',
                        text: '**How – Eppadi work aagudhu?**',
                    },
                    {
                        type: 'heading',
                        text: 'Webpack:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Dev server start aagumbodhu app-la irukka ella files-ayum scan pannum',
                            'Ellathaiyum bundle panni build pannum',
                            'Andha bundle ready aana pinnadi dhaan browser-ku serve pannum',
                            'Project periya aaga aaga, startup-um HMR-um slow aagum.',
                        ],
                    },
                    {
                        type: 'heading',
                        text: 'Vite:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Dev-la bundle panna maatadhu',
                            'Browser native ESM use panni edhu venumo andha file-ai mattum on-demand request pannum',
                            'Vite andha file-ai serve pannum',
                            'Dependencies-ku esbuild use panni pre-bundle panni cache pannum',
                            'Production build-ku Rollup use pannum',
                        ],
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Important Difference',
                            toolA: 'Point',
                            toolB: 'Webpack',
                            toolC: 'Vite',
                            comparison: [
                                {
                                    toolA: 'Dev start',
                                    toolB: 'Slow (bundle first)',
                                    toolC: 'Fast (on-demand)',
                                },
                                {
                                    toolA: 'HMR (save-ku update)',
                                    toolB: 'Project big-aana slow aagum',
                                    toolC: 'Almost instant',
                                },
                                {
                                    toolA: 'Config',
                                    toolB: 'Complex, more setup',
                                    toolC: 'Simple, less config',
                                },
                                {
                                    toolA: 'Production build',
                                    toolB: 'Webpack itself',
                                    toolC: 'Rollup',
                                },
                                {
                                    toolA: 'Ecosystem',
                                    toolB: 'Romba old, mature',
                                    toolC: 'Newer, fast-a growing',
                                },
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
                        text: '500 pages irukku, but user Home page-la mattum irukkaaru.',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '**Webpack:** Ella 500 pages-ayum bundle pannitu dhaan start aagum',
                            '**Vite:** Home page mattum load pannum, udane start aagum',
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
                            'Webpack bundles the entire app before the dev server starts, so as the project grows, startup and hot reload become slower.',
                            'Vite uses native ES modules in development and serves files on demand, so the dev server starts almost instantly and HMR stays fast.',
                            'For dependencies, Vite uses esbuild, and for production it uses Rollup.',
                            'Webpack is more mature and highly configurable, but Vite gives a faster developer experience with less setup.',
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
                            'Webpack dev server start aagumbodhu app-ai full-aa bundle pannum, so project periya aagaa aaga startup-um hot reload-um slow aagum.',
                            'Vite development-la native ES modules use pannum, files-ah on-demand-a serve pannum, so server almost instant-a start aagum.',
                            'Dependencies-ku esbuild use pannum, production-ku Rollup use pannum.',
                            'Webpack romba mature-um, configure panna romba options irukku. Aana Vite-la setup simple, developer experience fast.',
                        ],
                    },
                ],
            },
        ],
        tips: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Tip:** Interview-la "Webpack vs Vite, which is better?" nu kettaa, "Depends on project" nu sollunga. New project-ku Vite, legacy or complex custom setup-ku Webpack nu solluvadhu balanced answer.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'vite-3',
        topicId: 'vite',
        title: 'Env variables (import.meta.env, the VITE_ prefix), aliases, proxy config.',
        difficulty: 'Intermediate',
        status: 'in-progress',
        priority: 'medium',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**What – Concept enna?**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Env variables = Build time-la config values (API URL, app name) code-ku veliye vekkura settings. `import.meta.env` moolama Vite-la andha values-ah code-la padikalaam.',
                            'Aliases = `../../../components/Button` maari long paths-ku short name kudukkura vazhi. Example: `@/components/Button`.',
                            'Proxy = Dev server-la oru request-ah backend-ku forward panra setting. Browser-la CORS error varaama thadukka use aagum.',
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
                        text: '**Why – Ethukku use pannanum?**',
                    },
                    {
                        type: 'heading',
                        text: 'Env Variables:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Dev, staging, production-ku vera vera API URL use panna',
                            'Config-ah code-la hardcode panna vendaam',
                            'Secret keys-ah veliye vekka (aana client-side-la full security kidaikaadhu, adha pathi keela parunga)',
                        ],
                    },
                    {
                        type: 'heading',
                        text: 'Aliases:',
                    },
                    {
                        type: 'sub-items',
                        items: ['Import paths clean-a irukkum', 'Folder move panninaalum imports easy-a maatalam'],
                    },
                    {
                        type: 'heading',
                        text: 'Proxy:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Frontend `localhost:5173`, backend `localhost:8080` nu irundha browser CORS block pannum. Proxy irundha same origin maari irukkum',
                            'Production-la nginx maari real server-la setup panradhu idhu dev-la simulate pannum',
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
                        type: 'paragraph',
                        text: '**How – Eppadi work aagudhu?**',
                    },
                    {
                        type: 'heading',
                        text: '1. Env Variables:',
                    },
                    {
                        type: 'heading',
                        text: '`.env` file-la values ezhudhurom:',
                    },
                    {
                        type: 'code',
                        text: `
                            VITE_API_URL=https://api.example.com
                            DB_PASSWORD=secret123
                        `,
                    },
                    {
                        type: 'heading',
                        text: 'Code-la:',
                    },
                    {
                        type: 'code',
                        text: `
                            const apiUrl = import.meta.env.VITE_API_URL;
                            console.log(import.meta.env.MODE); // development / production
                        `,
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**Important rule:** VITE_ prefix irukka variables mattum client code-ku expose aagum.',
                            'DB_PASSWORD maari prefix illaadha values build-la vara maatadhu.',
                            'Ana idhu security illa, VITE_ values JS bundle-la plain text-a dhaan irukkum, so real secrets-ah frontend-la vekkaadheenga.',
                        ],
                    },
                    {
                        type: 'heading',
                        text: '2. Aliases:',
                    },
                    {
                        type: 'code',
                        text: `
                        // vite.config.js:
                        import { defineConfig } from 'vite';
                        import path from 'path';

                        export default defineConfig({
                        resolve: {
                            alias: {
                            '@': path.resolve(__dirname, './src'),
                            },
                        },
                        });
                        
                        // js
                        import Button from '@/components/Button';
                        `,
                    },
                    {
                        type: 'paragraph',
                        text: 'Vite `@` ah `src` folder-ah maathi resolve pannum. Also `jsconfig.json / tsconfig.json`-la `paths` um set pannanum, illana editor-ku autocomplete varaadhu.',
                    },
                    {
                        type: 'heading',
                        text: '3. Proxy:',
                    },
                    {
                        type: 'code',
                        text: `export default defineConfig({
                            server: {
                                proxy: {
                                '/api': {
                                    target: 'http://localhost:8080',
                                    changeOrigin: true,
                                },
                                },
                            },
                            });`,
                    },
                    {
                        type: 'paragraph',
                        text: "Ippo browser `fetch('/api/users')` pannina, Vite andha request-ah `http://localhost:8080/api/users`-ku forward pannum. Browser-ku ellam same origin maari theriyum, so CORS issue varaadhu.",
                    },
                    {
                        type: 'paragraph',
                        text: '**Summary:** Env variables config-ah code-ku veliye vaikkum, aliases imports-ah short aakkum, proxy dev-la backend-oda pesa CORS illaama help pannum.',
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
                        text: 'Oru React app `localhost:5173`-la run aagudhu, backend API `localhost:8080`-la irukku, and deep folder-la irundhu button import pannanum.',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '**Env Variable:** Staging-ku `VITE_API_URL=https://staging-api.app.com`, Prod-ku `https://api.app.com`',
                            '**Alias:** `../../../shared/ui/Button` badhila `@/shared/ui/Button`',
                            '**Proxy:** `/api/orders` call Vite dev server vazhiya `http://localhost:8080/api/orders`-ku pogum',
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
                            'In Vite, environment variables are loaded from .env files and exposed through import.meta.env.',
                            'Only variables prefixed with VITE_ are exposed to client code, while unprefixed values stay off the client bundle—though nothing on the client is truly secret, so real secrets belong on the backend.',
                            'For aliases, I configure resolve.alias in vite.config (and mirror paths in tsconfig/jsconfig) so imports like @/components stay clean and refactor-friendly.',
                            'In development, I use server.proxy to forward requests like /api to the backend server, avoiding CORS issues by keeping requests on the same origin from the browser perspective.',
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
                            'Vite-la environment variables .env file-la irundhu load aagum, import.meta.env moolama code-la use pannalaam.',
                            'VITE_ prefix irukka variables mattum client code-ku expose aagum; aana bundle-la plain text-a irukkum so real secrets frontend-la vekka koodaadhu.',
                            'Aliases-ku vite.config-la resolve.alias (plus tsconfig/jsconfig paths) set panni @/components maari clean imports use pannuvom.',
                            'Development-la server.proxy moolama /api requests-ah backend-ku forward pannuvom, browser same origin-ah paakkum so CORS issue varaadhu.',
                        ],
                    },
                ],
            },
        ],
        tips: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Tip:** Interview-la "Secret-ah env variable-la vekkalaama?" nu kettaa, "Vite-la VITE_ values client bundle-la public-a irukkum, so real secrets backend/server-la dhaan vekkanum" nu sollunga. Idhu security awareness kaattum.',
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'vite-4',
        topicId: 'vite',
        title: 'How do you analyze and reduce bundle size? (Manual chunks, tree-shaking, lazy loading.)',
        difficulty: 'Intermediate',
        status: 'in-progress',
        priority: 'medium',
        what: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**What – Concept enna?**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Bundle size = Production-ku build pannaa vara JS, CSS files-oda total size. User app open pannumbodhu browser idha download pannanum; periya aana page load aaga neram aagum, mukkiyama mobile network-la.',
                            'Bundle size-ah analyze pannradhu = edhu periya block-ah irukku, edhu thevaiyillaama irukku nu kandupudikkradhu.',
                            'Bundle size-ah reduce pannradhu = thevaiyaana code-ah mattum load pannradhu.',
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
                        text: '**Why – Ethukku use pannanum?**',
                    },
                    {
                        type: 'heading',
                        text: 'Bundle Size Optimization:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**First load fast aagum:** User first page-ku vandhu udane screen paakalaam',
                            '**Mobile users-ku help aagum:** Slow network-la chinna bundle dhaan nalla experience tharum',
                            '**Performance score improve aagum:** Lighthouse matrum Core Web Vitals (LCP, TTI) la nalla score kidaikkum',
                            '**Bandwidth save aagum:** User data usage and cost kammi aagum',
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
                        type: 'paragraph',
                        text: '**How – Eppadi work aagudhu?**',
                    },
                    {
                        type: 'heading',
                        text: '1. Analyze pannradhu',
                    },
                    {
                        type: 'paragraph',
                        text: 'Mothal, `vite build` run pannum pothu terminal-la chunk sizes kaattum:',
                    },
                    {
                        type: 'code',
                        text: `dist/assets/index-a1b2c3.js    450.20 kB
        dist/assets/vendor-d4e5f6.js   180.00 kB`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Detailed-a paarkka `rollup-plugin-visualizer` use pannalaam:',
                    },
                    {
                        type: 'code',
                        text: `// vite.config.js
        import { visualizer } from 'rollup-plugin-visualizer';

        export default defineConfig({
        plugins: [visualizer({ open: true })],
        });`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Build aana pinnadi oru treemap browser-la open aagum. Andha map-la edhu periya block-ah irukku nu paarthu, andha library-ah investigate pannalaam. Example: `moment.js` periya-aa irundha `dayjs` maathalaam.',
                    },
                    {
                        type: 'heading',
                        text: '2. Tree-shaking',
                    },
                    {
                        type: 'paragraph',
                        text: 'Rollup, ESM imports-la use aagaadha code-ah remove pannum. Aana whole library-ah import pannaa remove panna mudiyaadhu.',
                    },
                    {
                        type: 'code',
                        text: `// Bad: whole lodash bundle-la varum
        import _ from 'lodash';
        _.debounce(fn, 300);

        // Good: debounce mattum varum
        import { debounce } from 'lodash-es';
        debounce(fn, 300);`,
                    },
                    {
                        type: 'paragraph',
                        text: 'Library-oda `package.json`-la `"sideEffects": false` irundha, Rollup safe-a unused code-ah remove pannum.',
                    },
                    {
                        type: 'heading',
                        text: '3. Manual chunks',
                    },
                    {
                        type: 'paragraph',
                        text: 'Vendor libraries (`react`, `react-dom`) oru separate file-ah pirikkalaam. App code maariyaalum andha file maaradhu, so browser cache-la nalla irukkum. App code change aagum pothu user vendor file-ah thiruba download panna vendaam.',
                    },
                    {
                        type: 'code',
                        text: `// vite.config.js
        export default defineConfig({
        build: {
            rollupOptions: {
            output: {
                manualChunks: {
                react: ['react', 'react-dom'],
                },
            },
            },
        },
        });`,
                    },
                    {
                        type: 'heading',
                        text: '4. Lazy loading',
                    },
                    {
                        type: 'paragraph',
                        text: 'Ella pages-ayum first load-la download pannaadhu. User andha page-ku poana mattum load pannum.',
                    },
                    {
                        type: 'code',
                        text: `import { lazy, Suspense } from 'react';

        const Dashboard = lazy(() => import('./pages/Dashboard'));

        function App() {
        return (
            <Suspense fallback={<p>Loading...</p>}>
            <Dashboard />
            </Suspense>
        );
        }`,
                    },
                    {
                        type: 'paragraph',
                        text: '`import()` dynamic-a irukkradhaala Vite andha file-ah thani chunk-a split pannum.',
                    },
                    {
                        type: 'paragraph',
                        text: '**Summary:** Mothal analyze pannunga edhu periya nu paarunga. Apram tree-shaking-ku ESM imports use pannunga, vendor-ah manual chunk-a piringa, rarely-used pages-ku lazy loading use pannunga.',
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
                        text: 'Oru dashboard app-la settings page-um `lodash` utilities-um irukku, aana user home page-la mattum dhaan varraaru.',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '**Tree-shaking:** Whole `lodash` badhila `debounce` mattum `lodash-es`-la irundhu import aagum',
                            '**Manual chunks:** React vendor bundle separate-a cache aagum',
                            '**Lazy loading:** User settings page open pannumbodhu mattum andha chunk download aagum',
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
                            'To reduce bundle size, I first analyze it using the Vite build output and rollup-plugin-visualizer to spot heavy dependencies.',
                            'I rely on tree-shaking with ES modules and named imports—such as importing debounce from lodash-es instead of the entire lodash library—so Rollup can strip unused code.',
                            'I configure manualChunks to separate stable vendor libraries like React into their own chunk for better browser caching.',
                            'I use React.lazy with dynamic import() and Suspense for routes or heavy components so users only download code for what they actually open.',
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
                            'Bundle size reduce panna mothal Vite build output-la chunk sizes paathu, rollup-plugin-visualizer use panni periya libraries kandupudippen.',
                            'Tree-shaking-ku ESM named imports use pannuven (example: lodash-es-la irundhu debounce mattum), app-la use aagaadha code remove aagum.',
                            'React maari vendor libraries-ah manualChunks-la separate chunk-a pirippen, so browser cache nalla work aagum.',
                            'Pages or heavy components-ku React.lazy matrum dynamic import() use panni lazy loading pannuven, so user open panra page-oda code mattum load aagum.',
                        ],
                    },
                ],
            },
        ],
        tips: [
            {
                label: '',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Tip:** Interview-la "How do you analyze?" nu kettaa, "Build output and visualizer" nu sollunga—adhu hands-on experience kaattum. Oru example project-ah solli, "moment.js-ah dayjs-ku maathi bundle ~60 kB kammi aachu" maari concrete number sonna romba impressive-a irukkum.',
                    },
                ],
            },
        ],
    }),
];
