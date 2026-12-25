import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ProgressProvider } from '@/components/providers/progress-provider';
import { QuestionList } from '@/components/QuestionList';
import { getTopicById, getTopicsWithCounts, TOPICS } from '@/lib/data';

interface ITopicPageProps {
    params: Promise<{ topic: string }>;
    searchParams: Promise<{ subtopic?: string | string[] }>;
}

export const generateStaticParams = () => {
    return TOPICS.map((topic) => ({ topic: topic.id }));
};

export const generateMetadata = async ({ params }: ITopicPageProps): Promise<Metadata> => {
    const { topic: topicId } = await params;
    const topic = getTopicById(topicId);
    return {
        title: topic ? `${topic.name} Questions` : 'Topic',
    };
};

const TopicPage = async ({ params, searchParams }: ITopicPageProps) => {
    const { topic: topicId } = await params;
    const { subtopic } = await searchParams;
    const topic = getTopicsWithCounts().find((item) => item.id === topicId);

    if (!topic) {
        notFound();
    }

    const requestedSubtopicId = Array.isArray(subtopic) ? subtopic[0] : subtopic;
    const subtopicId = requestedSubtopicId || (topic.subtopics?.length ? topic.subtopics[0].id : undefined);

    return (
        <ProgressProvider>
            <QuestionList topic={topic} subtopicId={subtopicId} />
        </ProgressProvider>
    );
};

export default TopicPage;
