'use client';

import Link from 'next/link';
import { ArrowRight, Circle, CircleCheck, RotateCcw } from 'lucide-react';

import { Breadcrumb } from '@/components/Breadcrumb';
import { useProgress } from '@/components/providers/progress-provider';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { getTopicQuestionsInDisplayOrder } from '@/lib/data';
import { cn } from '@/lib/utils';
import type { ITopic, QuestionPriority } from '@/types';

const DIFFICULTY_CLASS: Record<string, string> = {
    Beginner: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    Intermediate: 'border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-300',
    Advanced: 'border-rose-500/20 bg-rose-500/10 text-rose-700 dark:text-rose-300',
};

const PRIORITY_CLASS: Record<QuestionPriority, string> = {
    high: 'border-red-500/20 bg-red-500/10 text-red-700 dark:text-red-300',
    'very high': 'border-purple-500/20 bg-purple-500/10 text-purple-700 dark:text-purple-300',
    medium: 'border-yellow-500/20 bg-yellow-500/10 text-yellow-700 dark:text-yellow-300',
    low: 'border-slate-500/20 bg-slate-500/10 text-slate-700 dark:text-slate-300',
};

interface IQuestionListProps {
    topic: ITopic;
    subtopicId?: string;
}

const NODE_SUBTOPIC_RANGES: Record<string, [number, number] | null> = {
    introduction: [1, 5],
    internals: [6, 11],
    'async-programming': [12, 16],
    'core-modules': [17, 21],
    'streams-buffers': [22, 26],
};

const getNodeQuestionNumber = (questionId: string): number | undefined => {
    const match = /^node-js-(\d+)$/.exec(questionId);
    return match ? Number(match[1]) : undefined;
};

export const QuestionList = ({ topic, subtopicId }: IQuestionListProps) => {
    const { getQuestion, resetTopicProgress } = useProgress();
    let topicQuestions = getTopicQuestionsInDisplayOrder(topic.id);

    if (topic.id === 'nodejs') {
        const range = subtopicId ? NODE_SUBTOPIC_RANGES[subtopicId] : undefined;

        if (!subtopicId || !(subtopicId in NODE_SUBTOPIC_RANGES)) {
            topicQuestions = [];
        } else if (range === null) {
            topicQuestions = [];
        } else if (range) {
            topicQuestions = topicQuestions.filter((question) => {
                const number = getNodeQuestionNumber(question.id);
                return number !== undefined && number >= range[0] && number <= range[1];
            });
        }
    }

    const questions = topicQuestions.map(getQuestion);
    const selectedSubtopic = topic.subtopics?.find((subtopic) => subtopic.id === subtopicId);
    const listTitle = topic.id === 'nodejs' && selectedSubtopic ? selectedSubtopic.name : topic.name;
    const noNodeSubtopicSelected = topic.id === 'nodejs' && !subtopicId;

    const progress = {
        total: questions.length,
        completed: questions.filter((q) => q.status === 'completed').length,
        remaining: questions.length - questions.filter((q) => q.status === 'completed').length,
    };

    const handleResetTopic = () => {
        if (
            window.confirm(
                `Reset progress for ${topic.name}? Completed and In Progress status in this topic will be cleared.`,
            )
        ) {
            resetTopicProgress(topic.id);
        }
    };

    return (
        <div className="mx-auto w-full max-w-4xl">
            <Breadcrumb items={[{ label: topic.name }]} />

            <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                    <h1 className="text-[1.75rem] leading-snug font-semibold tracking-tight text-foreground sm:text-3xl">
                        {listTitle} Questions
                    </h1>
                    <p className="mt-2.5 text-[15px] text-muted-foreground">
                        {progress.total} Questions · {progress.completed} Completed · {progress.remaining} Remaining
                    </p>
                </div>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="shrink-0 text-[13px] text-muted-foreground"
                    onClick={handleResetTopic}
                    aria-label={`Reset progress for ${topic.name}`}
                >
                    <RotateCcw className="size-3.5" aria-hidden="true" />
                    Reset
                </Button>
            </header>

            <ul className="flex flex-col gap-2.5">
                {questions.length > 0 ? (
                    questions.map((question, index) => {
                        const StatusIcon =
                            question.status === 'completed'
                                ? CircleCheck
                                : question.status === 'in-progress'
                                  ? ArrowRight
                                  : Circle;

                        const statusLabel =
                            question.status === 'completed'
                                ? 'Completed'
                                : question.status === 'in-progress'
                                  ? 'In Progress'
                                  : 'Not Started';

                        return (
                            <li key={question.id} className="flex items-center gap-2.5">
                                <div className="text-lg font-semibold hidden lg:block">{`${index + 1} )`}</div>
                                <Link
                                    href={`/${topic.id}/${question.id}`}
                                    className="group block rounded-xl flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                    <Card className="card-premium rounded-xl ring-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-primary/25">
                                        <CardContent className="flex items-start gap-3.5 py-1">
                                            <StatusIcon
                                                className={cn(
                                                    'mt-1 size-5 shrink-0',
                                                    question.status === 'completed' &&
                                                        'text-emerald-600 dark:text-emerald-400',
                                                    question.status === 'in-progress' && 'text-primary',
                                                    question.status === 'not-started' && 'text-muted-foreground/60',
                                                )}
                                                aria-hidden="true"
                                            />
                                            <div className="min-w-0 flex-1">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <h2 className="text-[15.5px] leading-snug font-medium text-foreground">
                                                        {question.title}
                                                    </h2>
                                                    <Badge
                                                        variant="outline"
                                                        className={cn(
                                                            'text-xs',
                                                            PRIORITY_CLASS[question.priority || 'low'],
                                                        )}
                                                    >
                                                        {question.priority || 'Low'}
                                                    </Badge>
                                                    <Badge
                                                        variant="outline"
                                                        className={cn('text-xs', DIFFICULTY_CLASS[question.difficulty])}
                                                    >
                                                        {question.difficulty}
                                                    </Badge>
                                                    <Badge variant="secondary" className="text-xs">
                                                        {statusLabel}
                                                    </Badge>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            </li>
                        );
                    })
                ) : (
                    <div className="flex flex-col gap-3 font-nunito-sans items-center justify-center h-96 rounded-lg bg-white/25 border border-gray-200 p-4">
                        <div className="mb-4 rounded-full bg-blue-50 p-4 text-blue-600">
                            <svg
                                className="w-10 h-10"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="1.5"
                                    d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm0 5.25h.007v.008H3.75V12zm0 5.25h.007v.008H3.75v-.008z"
                                ></path>
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-primary">
                            {noNodeSubtopicSelected ? 'Select a Node.js Subtopic' : 'No Questions Added Yet'}
                        </h2>
                        <p className="text-muted-foreground text-base">
                            {noNodeSubtopicSelected
                                ? 'Choose one of the Node.js subtopics from the sidebar.'
                                : 'No questions found for this topic or subtopic.'}
                        </p>
                    </div>
                )}
            </ul>
        </div>
    );
};
