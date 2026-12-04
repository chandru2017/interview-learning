import type { IQuestion } from '@/types';

import { createQuestion } from '@/lib/questions/create-question';

export const nextQuestionsSet7: IQuestion[] = [
    createQuestion({
        id: 'nx-31',
        topicId: 'nextjs',
        title: 'What is a hydration error, and how do you avoid it?',
        difficulty: 'Advanced',
        status: 'in-progress',
        priority: 'high',
        interviewAnswer: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'A hydration error occurs when the HTML rendered on the server does not match the initial render on the client.',
                            'In Next.js, the server generates HTML first, and React hydrates it on the client by attaching event handlers and making the page interactive.',
                            'Common causes include using browser APIs like localStorage, window, random values, and dynamic dates during rendering.',
                            'To avoid hydration errors, I make sure the initial server and client output is consistent. I use useEffect for browser-specific logic and dynamic imports with ssr: false when necessary.',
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
                            'Server render pannura HTML-um client initial render pannura HTML-um match aagala na hydration error varum.',
                            'Next.js-la server first-ah HTML generate pannum. Appuram React client-side-la event handlers attach panni page-ah interactive-ah maathum. Indha process-ku hydration nu solluvom.',
                            'localStorage, window, random values, dynamic dates madhiri browser-specific values render pannumbodhu hydration error varalam.',
                            'Idha avoid panna server and client initial output consistent-ah maintain pannuven. Browser-specific logic-ku useEffect use pannuven. Thevai irundha dynamic import with ssr: false use pannuven.',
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
                        text: '**What – Hydration na enna?**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'First hydration concept purinjikkanum.',
                            'Next.js-la Server Side Rendering (SSR) use pannumbodhu server first-ah HTML generate pannum.',
                            'Browser-ku andha HTML send pannum.',
                            'Adhukku appuram React JavaScript execute aagi existing HTML-ku event handlers attach pannum.',
                            'Indha process-ku dhaan Hydration nu solluvom.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Simple-ah:**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**Server** = HTML generate pannum.',
                            '**Client** = HTML-ah interactive-ah maathum.',
                            '**Hydration** = Server HTML + Client React functionality.',
                        ],
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Hydration Error na enna?**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Server render pannura HTML-um client initial render pannura HTML-um different-ah irundha hydration error varum.',
                            'React expect pannura HTML-um browser-la irukkura HTML-um match aaganum.',
                            'Match aagala na hydration mismatch error varum.',
                        ],
                    },
                ],
            },
            {
                label: '3',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Common Causes**',
                    },
                    {
                        type: 'paragraph',
                        text: '**A. Browser APIs**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`window`, `localStorage`, `document` madhiri browser APIs server-la available illa.',
                            'Server rendering time-la direct-ah use panna error varalam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**B. Date and Time**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`Date.now()` or `new Date()` render time-la use pannumbodhu server and client values different-ah irukkalam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**C. Random Values**',
                    },
                    {
                        type: 'bullets',
                        items: ['`Math.random()` server and client-la different values return pannum.'],
                    },
                    {
                        type: 'paragraph',
                        text: '**D. Conditional Rendering**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            "`typeof window !== 'undefined'` use panni server and client-ku different JSX return pannina mismatch varalam.",
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**E. Invalid HTML**',
                    },
                    {
                        type: 'bullets',
                        items: ['`<div>` inside `<p>` madhiri invalid HTML nesting hydration errors cause pannalam.'],
                    },
                ],
            },
            {
                label: '4',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**How – How do you avoid it?**',
                    },
                    {
                        type: 'paragraph',
                        text: '**Solution 1: Use useEffect for browser-specific logic**',
                    },
                    {
                        type: 'code',
                        text: `'use client';

        import { useEffect, useState } from 'react';

        export default function Page() {
        const [theme, setTheme] = useState('light');

        useEffect(() => {
            const savedTheme = localStorage.getItem('theme');

            if (savedTheme) {
            setTheme(savedTheme);
            }
        }, []);

        return <div>Current theme: {theme}</div>;
        }`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Explanation:**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Initial render-la server and client rendu perum `light` display pannum.',
                            'Component mount aana appuram `useEffect` execute aagum.',
                            'Appuram `localStorage`-la irukkura theme update pannuvom.',
                            'So initial hydration mismatch avoid pannalam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Solution 2: Use dynamic import with ssr: false**',
                    },
                    {
                        type: 'bullets',
                        items: ['Browser-specific libraries SSR support pannalana, dynamic import use pannalam.'],
                    },
                    {
                        type: 'code',
                        text: `'use client';

        import dynamic from 'next/dynamic';

        const Chart = dynamic(
        () => import('./Chart'),
        { ssr: false }
        );

        export default function Dashboard() {
        return <Chart />;
        }`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`ssr: false` use pannina andha component server-side render aagadhu.',
                            'Browser-la mattum load aagum.',
                            'Browser-specific libraries-ku useful-ah irukkum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Solution 3: Use suppressHydrationWarning**',
                    },
                    {
                        type: 'code',
                        text: `<time suppressHydrationWarning>
        {new Date().toLocaleString()}
        </time>`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Specific element-la unavoidable text mismatch irundha use pannalam.',
                            'Idhu warning-ah suppress pannum; actual mismatch-ah fix pannaadhu.',
                            'So limited-ah use pannanum.',
                        ],
                    },
                ],
            },
        ],
    }),
];
