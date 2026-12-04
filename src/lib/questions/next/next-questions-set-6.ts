import type { IQuestion } from '@/types';

import { createQuestion } from '@/lib/questions/create-question';

export const nextQuestionsSet6: IQuestion[] = [
    createQuestion({
        id: 'nx-26',
        topicId: 'nextjs',
        title: 'How would you use revalidate and revalidateTag in Next.js?',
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
                            '`revalidate` and `revalidateTag` are used in Next.js to refresh cached data when the underlying data changes.',
                            '`revalidatePath()` invalidates the cache for a specific route or path.',
                            '`revalidateTag()` invalidates cached data associated with a specific tag.',
                            'We use `revalidatePath()` when we want to refresh a particular page.',
                            'We use `revalidateTag()` when multiple pages share the same cached data.',
                            'For example, after creating or updating a product, we can call these functions to fetch the latest data instead of showing stale data.',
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
                        type: 'paragraph',
                        text: 'In Next.js, I use revalidatePath and revalidateTag to handle cache invalidation when data changes.',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'I use revalidatePath when I want to invalidate the cache for a specific route.',
                            'I use revalidateTag when multiple pages share the same cached data.',
                            'For example, after updating a product, I can revalidate the product listing page or invalidate the products tag.',
                            'This helps ensure users get updated data instead of outdated cached data.',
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
                        type: 'paragraph',
                        text: 'Next.js-la data change aagumbodhu cache invalidation handle panna revalidatePath and revalidateTag use pannuven.',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Specific route-oda cache invalidate panna revalidatePath use pannuven.',
                            'Multiple pages same cached data share pannumbodhu revalidateTag use pannuven.',
                            'For example, product update pannina product listing page-ah revalidate pannalam illa products tag-ah invalidate pannalam.',
                            'Idhu users-ku outdated cached data show aagama latest data display panna help pannum.',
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
                        text: '**What – Concept enna?**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`revalidatePath()` and `revalidateTag()` rendu functions-um Next.js-la cache invalidation panna use pannuvom.',
                            'Database-la data update aana, already cached data old data-va irukkalam.',
                            'Andha old cached data-va invalidate panni latest data fetch panna help pannum.',
                        ],
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**revalidatePath()**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`revalidatePath()` specific route-oda cache-ah invalidate panna use pannuvom.',
                            '**Example:** /products page-la product update pannina, andha page cache-ah revalidate pannalam.',
                            'Andha route next request-la latest data fetch pannum.',
                        ],
                    },
                    {
                        type: 'code',
                        text: `import { revalidatePath } from 'next/cache';

                        export async function updateProduct() {
                        // Update product in database

                        revalidatePath('/products');
                        }`,
                    },
                ],
            },
            {
                label: '3',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**revalidateTag()**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`revalidateTag()` specific tag-oda associated cached data-ah invalidate panna use pannuvom.',
                            'Multiple pages same data-va use pannumbodhu idhu useful-ah irukkum.',
                            'Oru tag use panni multiple places-la cached data-ah manage pannalam.',
                        ],
                    },
                    {
                        type: 'code',
                        text: `import { revalidateTag } from 'next/cache';

                            export async function updateProduct() {
                            // Update product in database

                            revalidateTag('products', 'max');
                            }`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            'nga products oru cache tag.',
                            'max stale-while-revalidate behaviour use pannum.',
                            'Next request-la stale data temporarily serve aagi, background-la fresh data fetch aagalam.',
                        ],
                    },
                ],
            },
            {
                label: '4',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Main Difference**',
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'revalidatePath vs revalidateTag',
                            toolA: 'revalidatePath',
                            toolB: 'revalidateTag',
                            comparison: [
                                {
                                    toolA: 'Specific route cache',
                                    toolB: 'Tagged data cache',
                                },
                                {
                                    toolA: 'Path-based',
                                    toolB: 'Tag-based',
                                },
                                {
                                    toolA: 'One route refresh panna useful',
                                    toolB: 'Shared data refresh panna useful',
                                },
                            ],
                        },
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
                        text: '**Suppose namma e-commerce application-la:**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '/products – Product listing page.',
                            '/products/1 – Product details page.',
                            '/dashboard – Dashboard page.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Indha three pages-um product data use pannudhu.',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Oru product update pannina, specific product page cache-ah refresh panna revalidatePath() use pannalam.',
                            'Multiple pages share panra product data cache-ah invalidate panna revalidateTag() use pannalam.',
                        ],
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'nx-27',
        topicId: 'nextjs',
        title: 'How does next/font improve application performance in Next.js?',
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
                            '`next/font` is a built-in Next.js feature that optimizes font loading.',
                            `It automatically self-hosts fonts, so we don't need external font requests at runtime. It also supports font preloading, subsetting, and fallback font adjustments to reduce layout shifts.`,
                            'I usually configure it in the root layout to maintain consistent typography across the application and improve performance.',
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
                            '`next/font` Next.js-la built-in-ah irukkura font optimization feature.',
                            'Idhu fonts-ah automatically self-host pannum. So runtime-la external font requests thevai illa. Font preloading, subsetting, and fallback font adjustments use panni layout shifts-ah reduce pannum.',
                            'Application full-ah consistent typography maintain pannavum performance improve pannavum root layout-la configure pannuven.',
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
                        text: '**What – Concept enna?**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`next/font` enpathu Next.js-la built-in font optimization feature.',
                            'Normal-ah Google Fonts use pannumbodhu external server-la irundhu font download aagum.',
                            'Aana next/font use pannina, build time-laye font files download panni namma application-oda static assets-la store pannidum.',
                            'Browser external Google Fonts request panna thevai illa.',
                        ],
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Why – Performance eppadi improve aagum?**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '**Self-hosting:** External font requests reduce aagum.',
                            '**Reduced CLS:** Fallback font and actual font size difference-ah adjust panni layout shift reduce pannum.',
                            '**Font preloading:** Important fonts browser-ku early-ah load panna help pannum.',
                            '**Font subsetting:** Thevaiyana language characters mattum load pannalam. Font file size reduce aagum.',
                            '**Variable fonts:** Multiple font weights handle panna single variable font use pannalam.',
                        ],
                    },
                ],
            },
            {
                label: '3',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**How – Small Code Example**',
                    },
                    {
                        type: 'paragraph',
                        text: 'app/layout.tsx',
                    },
                    {
                        type: 'code',
                        text: `import { Inter } from 'next/font/google';

                            const inter = Inter({
                            subsets: ['latin'],
                            display: 'swap',
                            });

                            export default function RootLayout({
                            children,
                            }: {
                            children: React.ReactNode;
                            }) {
                                return (
                                    <html lang="en" className={inter.className}>
                                    <body>{children}</body>
                                    </html>
                                );
                            }`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Explanation:**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '**Inter** – Google Font import pannrom.',
                            '**subsets** – Required characters mattum load pannrom.',
                            `**display: 'swap'** – Custom font load aagura varaikkum fallback font display aagum.`,
                            '**inter.className** – Application full-ah font apply pannrom.',
                        ],
                    },
                ],
            },
            {
                label: '4',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Main Difference**',
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'revalidatePath vs revalidateTag',
                            toolA: 'revalidatePath',
                            toolB: 'revalidateTag',
                            comparison: [
                                {
                                    toolA: 'Specific route cache',
                                    toolB: 'Tagged data cache',
                                },
                                {
                                    toolA: 'Path-based',
                                    toolB: 'Tag-based',
                                },
                                {
                                    toolA: 'One route refresh panna useful',
                                    toolB: 'Shared data refresh panna useful',
                                },
                            ],
                        },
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
                        text: '**Suppose namma e-commerce application-la:**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '/products – Product listing page.',
                            '/products/1 – Product details page.',
                            '/dashboard – Dashboard page.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Indha three pages-um product data use pannudhu.',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Oru product update pannina, specific product page cache-ah refresh panna revalidatePath() use pannalam.',
                            'Multiple pages share panra product data cache-ah invalidate panna revalidateTag() use pannalam.',
                        ],
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'nx-28',
        topicId: 'nextjs',
        title: 'What is the difference between Route Handlers (app/api) and Server Actions?',
        difficulty: 'Advanced',
        status: 'in-progress',
        priority: 'medium',
        interviewAnswer: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'In Next.js, both Route Handlers and Server Actions help us execute server-side logic, but they serve different purposes.',
                            'I use Route Handlers to create REST API endpoints that support HTTP methods like GET, POST, PUT, and DELETE. They are useful when we need API communication with external applications.',
                            'Server Actions are mainly used for data mutations like creating, updating, and deleting records. We can call them directly from React components or forms without manually writing fetch requests.',
                            'So, I prefer Route Handlers for API development and Server Actions for form submissions and internal data mutations.',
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
                            '`next/font` Next.js-la built-in-ah irukkura font optimization feature.',
                            'Idhu fonts-ah automatically self-host pannum. So runtime-la external font requests thevai illa. Font preloading, subsetting, and fallback font adjustments use panni layout shifts-ah reduce pannum.',
                            'Application full-ah consistent typography maintain pannavum performance improve pannavum root layout-la configure pannuven.',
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
                        text: '**What – Concept enna?**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`next/font` enpathu Next.js-la built-in font optimization feature.',
                            'Normal-ah Google Fonts use pannumbodhu external server-la irundhu font download aagum.',
                            'Aana next/font use pannina, build time-laye font files download panni namma application-oda static assets-la store pannidum.',
                            'Browser external Google Fonts request panna thevai illa.',
                        ],
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Why – Performance eppadi improve aagum?**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '**Self-hosting:** External font requests reduce aagum.',
                            '**Reduced CLS:** Fallback font and actual font size difference-ah adjust panni layout shift reduce pannum.',
                            '**Font preloading:** Important fonts browser-ku early-ah load panna help pannum.',
                            '**Font subsetting:** Thevaiyana language characters mattum load pannalam. Font file size reduce aagum.',
                            '**Variable fonts:** Multiple font weights handle panna single variable font use pannalam.',
                        ],
                    },
                ],
            },
            {
                label: '3',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**How – Small Code Example**',
                    },
                    {
                        type: 'paragraph',
                        text: 'app/layout.tsx',
                    },
                    {
                        type: 'code',
                        text: `import { Inter } from 'next/font/google';

                            const inter = Inter({
                            subsets: ['latin'],
                            display: 'swap',
                            });

                            export default function RootLayout({
                            children,
                            }: {
                            children: React.ReactNode;
                            }) {
                                return (
                                    <html lang="en" className={inter.className}>
                                    <body>{children}</body>
                                    </html>
                                );
                            }`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Explanation:**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '**Inter** – Google Font import pannrom.',
                            '**subsets** – Required characters mattum load pannrom.',
                            `**display: 'swap'** – Custom font load aagura varaikkum fallback font display aagum.`,
                            '**inter.className** – Application full-ah font apply pannrom.',
                        ],
                    },
                ],
            },
            {
                label: '4',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Main Difference**',
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'revalidatePath vs revalidateTag',
                            toolA: 'revalidatePath',
                            toolB: 'revalidateTag',
                            comparison: [
                                {
                                    toolA: 'Specific route cache',
                                    toolB: 'Tagged data cache',
                                },
                                {
                                    toolA: 'Path-based',
                                    toolB: 'Tag-based',
                                },
                                {
                                    toolA: 'One route refresh panna useful',
                                    toolB: 'Shared data refresh panna useful',
                                },
                            ],
                        },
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
                        text: '**Suppose namma e-commerce application-la:**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '/products – Product listing page.',
                            '/products/1 – Product details page.',
                            '/dashboard – Dashboard page.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Indha three pages-um product data use pannudhu.',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            'Oru product update pannina, specific product page cache-ah refresh panna revalidatePath() use pannalam.',
                            'Multiple pages share panra product data cache-ah invalidate panna revalidateTag() use pannalam.',
                        ],
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'nx-29',
        topicId: 'nextjs',
        title: 'How do you use the Metadata API? What is generateMetadata?',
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
                            'In Next.js, I use the Metadata API to manage SEO-related information like page titles, descriptions, keywords, and Open Graph images.',
                            'For static pages, I use the `metadata` object. For dynamic pages, I use `generateMetadata`, which allows me to fetch page data and generate dynamic titles and descriptions based on route parameters.',
                            'Next.js automatically generates the required HTML head tags. This helps maintain proper SEO and social media sharing information across the application.',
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
                            'Next.js-la page title, description, keywords, Open Graph images madhiri SEO-related information manage panna Metadata API use pannuven.',
                            'Static pages-ku `metadata` object use pannuven. Dynamic pages-ku `generateMetadata` use pannuven. Idhula route parameters use panni page data fetch seithu dynamic title and description generate pannalam.',
                            'Next.js automatically required HTML head tags create pannidum. Idhu application full-ah proper SEO and social media sharing information maintain panna help pannum.',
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
                        text: '**What – Concept enna?**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Next.js-la `Metadata API` SEO-related information manage panna use pannuvom.',
                            'Browser tab-la display aagura page title, search engine-la display aagura description, social media sharing image ellam define pannalam.',
                            'Next.js automatically required HTML head tags generate pannidum.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Important metadata fields:',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**title** – Page title.',
                            '**description** – Page description',
                            '**keywords** – SEO keywords.',
                            '**openGraph** – Facebook, LinkedIn madhiri platforms-la share pannumbodhu display aagura information.',
                            '**twitter** – Twitter/X sharing metadata.',
                            '**robots** – Search engine crawling instructions.',
                        ],
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Static Metadata**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Page content change aagaama fixed-ah irundha metadata object use pannuvom.',
                            'Example: About page, Contact page.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Code Example:**',
                    },
                    {
                        type: 'paragraph',
                        text: 'File: `app/about/page.tsx`',
                    },
                    {
                        type: 'code',
                        text: `import type { Metadata } from 'next';

                            export const metadata: Metadata = {
                            title: 'About Us | Archer Review',
                            description: 'Learn more about Archer Review.',
                            };

                            export default function AboutPage() {
                            return <h1>About Us</h1>;
                            }`,
                    },
                ],
            },
            {
                label: '3',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**What is generateMetadata?**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`generateMetadata` is an async function.',
                            'Dynamic pages-ku metadata generate panna use pannuvom.',
                            'Route parameters (params) use panni database or API-la irundhu data fetch pannalam.',
                            'Fetched data base panni dynamic title and description return pannalam.',
                            'Example: Product details page.',
                            'File: `app/products/[id]/page.tsx`',
                        ],
                    },
                    {
                        type: 'code',
                        text: `import type { Metadata } from 'next';

                            type Props = {
                            params: Promise<{ id: string }>;
                            };

                            export async function generateMetadata({
                            params,
                            }: Props): Promise<Metadata> {
                            const { id } = await params;

                            const product = await fetch(
                                "https://api.example.com/products/${`id`}"
                            ).then((res) => res.json());

                            return {
                                title: "${`product.name`} | My Store",
                                description: product.description,
                            };
                            }

                            export default function ProductPage() {
                            return <h1>Product Details</h1>;
                            }`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`params` moolama product ID get pannuvom.',
                            'API call panni product details fetch pannuvom.',
                            'Product name and description use panni dynamic metadata generate pannuvom.',
                            'Next.js automatically HTML head tags create pannidum.',
                        ],
                    },
                ],
            },
            {
                label: '4',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Main Difference**',
                    },
                    {
                        type: 'table',
                        content: {
                            title: 'Static Metadata vs generateMetadata',
                            toolA: 'Feature',
                            toolB: 'metadata',
                            toolC: 'generateMetadata',
                            comparison: [
                                {
                                    toolA: 'Type',
                                    toolB: 'Static',
                                    toolC: 'Dynamic',
                                },
                                {
                                    toolA: 'Usage',
                                    toolB: 'Fixed content',
                                    toolC: 'Dynamic content',
                                },
                                {
                                    toolA: 'API fetching',
                                    toolB: 'Not needed',
                                    toolC: 'Can fetch data',
                                },
                                {
                                    toolA: 'Function',
                                    toolB: 'Object',
                                    toolC: 'Async function',
                                },
                                {
                                    toolA: 'Example',
                                    toolB: 'About page',
                                    toolC: 'Product details page',
                                },
                            ],
                        },
                    },
                ],
            },
        ],
    }),
    createQuestion({
        id: 'nx-30',
        topicId: 'nextjs',
        title: 'How do you handle sitemap, robots.txt, and Open Graph images?',
        difficulty: 'Advanced',
        status: 'in-progress',
        priority: 'medium',
        interviewAnswer: [
            {
                label: '',
                blocks: [
                    {
                        type: 'bullets',
                        items: [
                            'In Next.js, I handle sitemap, robots.txt, and Open Graph images to improve technical SEO and social media sharing.',
                            'I use `sitemap.ts` to list all important static and dynamic URLs so search engines can discover our pages.',
                            'I use `robots.ts` to control which paths search engine crawlers can access and include the sitemap URL.',
                            'For Open Graph images, I use `opengraph-image.png` for static images or `ImageResponse` to generate dynamic images for blog and course pages.',
                            'I also validate the sitemap using Google Search Console and check social sharing previews to ensure everything works correctly.',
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
                            'Next.js-la technical SEO and social media sharing improve panna sitemap, robots.txt, and Open Graph images handle pannuven.',
                            '`sitemap.ts` use panni important static and dynamic URLs list pannuven. Idhu search engines-ku namma website pages discover panna help pannum.',
                            '`robots.ts` use panni search engine crawlers endha paths access pannalam nu control pannuven. Adhoda sitemap URL-um include pannuven.',
                            'Open Graph images-ku static images-na `opengraph-image.png` use pannuven. Blog and course pages-ku dynamic images generate panna ImageResponse use pannuven.',
                            'Google Search Console-la sitemap validate panni, social media sharing preview correct-ah work aagudha nu check pannuven.',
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
                        text: '**What – Concept enna?**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Indha three concepts-um Next.js-la Technical SEO improve panna use pannuvom.',
                            '**Sitemap**: Website-la irukkura important URLs list-ah search engines-ku provide pannum.',
                            '**robots.txt**: Search engine crawlers endha pages-ah crawl pannalam, endha paths-ah crawl panna koodadhu nu instructions provide pannum.',
                            '**Open Graph Images**: Website URL-ah social media-la share pannumbodhu preview image display panna use pannuvom.',
                        ],
                    },
                ],
            },
            {
                label: '2',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Sitemap – sitemap.ts**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Search engines-ku website pages discover panna help pannum.',
                            'Static and dynamic URLs rendu-me include pannalam.',
                            'Blog pages, product pages, course pages madhiri dynamic URLs database/API-la irundhu generate pannalam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'File: `app/sitemap.ts`',
                    },
                    {
                        type: 'code',
                        text: `import type { MetadataRoute } from 'next';

        export default function sitemap(): MetadataRoute.Sitemap {
        return [
            {
            url: 'https://example.com',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 1,
            },
            {
            url: 'https://example.com/about',
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
            },
        ];
        }`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Important:**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            '**url** – Page URL.',
                            '**lastModified** – Last update date.',
                            '**changeFrequency** – Expected update frequency.',
                            '**priority** – Relative importance of the URL.',
                        ],
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Output: `https://example.com/sitemap.xml`',
                            'Note: `priority` and `changeFrequency` are hints; search engines may ignore them.',
                        ],
                    },
                ],
            },
            {
                label: '3',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**robots.txt – robots.ts**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Search engine crawlers-ku instructions provide pannum.',
                            'Admin pages, private dashboard paths madhiri pages-ah crawling-la restrict pannalam.',
                            'Sitemap URL-ah robots file-la mention pannalam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'File: `app/robots.ts`',
                    },
                    {
                        type: 'code',
                        text: `import type { MetadataRoute } from 'next';

        export default function robots(): MetadataRoute.Robots {
        return {
            rules: {
            userAgent: '*',
            allow: '/',
            disallow: '/admin/',
            },
            sitemap: 'https://example.com/sitemap.xml',
        };
        }`,
                    },
                    {
                        type: 'paragraph',
                        text: '**Explanation:**',
                    },
                    {
                        type: 'sub-items',
                        items: [
                            "`userAgent: '*'` – All crawlers-ku apply aagum.",
                            "`allow: '/'` – Website pages crawl panna allow pannum.",
                            "`disallow: '/admin/'` – Admin path crawl panna vendam nu instruction kudukkum.",
                            '**sitemap** – Sitemap location provide pannum.',
                        ],
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Output: `https://example.com/robots.txt`',
                            'Important: `robots.txt` security feature illa. Disallowed pages public-ah accessible-ah irundha users access panna mudiyum. Sensitive pages-ku authentication and authorization implement pannanum.',
                        ],
                    },
                ],
            },
            {
                label: '4',
                blocks: [
                    {
                        type: 'paragraph',
                        text: '**Open Graph Images**',
                    },
                    {
                        type: 'bullets',
                        items: [
                            'Facebook, LinkedIn, WhatsApp madhiri platforms-la website link share pannumbodhu preview image display aagum.',
                            '`og:title`, `og:description`, `og:image` metadata configure pannuvom.',
                            'Next.js-la static and dynamic OG images support irukku.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Option A: Static OG Image**',
                    },
                    {
                        type: 'paragraph',
                        text: 'File structure:',
                    },
                    {
                        type: 'code',
                        text: `app/
        opengraph-image.png
        layout.tsx
        page.tsx`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`opengraph-image.png` add pannina Next.js automatically OG image metadata generate pannum.',
                            'Specific page-ku separate image venumna andha route folder-kulla image add pannalam.',
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: '**Option B: Dynamic OG Image**',
                    },
                    {
                        type: 'bullets',
                        items: ['Example: Different blog posts-ku different title and image generate pannanum.'],
                    },
                    {
                        type: 'paragraph',
                        text: 'File: `app/blog/[slug]/opengraph-image.tsx`',
                    },
                    {
                        type: 'code',
                        text: `import { ImageResponse } from 'next/og';

        export const alt = 'Blog preview image';
        export const size = {
        width: 1200,
        height: 630,
        };

        export const contentType = 'image/png';

        export default async function Image() {
        return new ImageResponse(
            (
            <div
                style={{
                display: 'flex',
                background: 'white',
                width: '100%',
                height: '100%',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 60,
                }}
            >
                Archer Review Blog
            </div>
            ),
            size
        );
        }`,
                    },
                    {
                        type: 'bullets',
                        items: [
                            '`ImageResponse` use panni image dynamically generate pannalam.',
                            'Blog title, course name madhiri dynamic content display pannalam.',
                        ],
                    },
                ],
            },
        ],
    }),
];
