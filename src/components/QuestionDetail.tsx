'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown } from 'lucide-react';

import { AnswerContent } from '@/components/AnswerContent';
import { Breadcrumb } from '@/components/Breadcrumb';
import { useProgress } from '@/components/providers/progress-provider';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getAdjacentQuestionIds, getNodeSubtopicIdForQuestionId, getTopicQuestionsInDisplayOrder } from '@/lib/data';
import { cn } from '@/lib/utils';
import type { IQuestion, ITopic, QuestionPriority } from '@/types';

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

type SectionId =
    | 'simple'
    | 'thanglish'
    | 'what'
    | 'why'
    | 'how'
    | 'senior'
    | 'example'
    | 'project'
    | 'interview'
    | 'interview-1'
    | 'tamil'
    | 'speaking'
    | 'story'
    | 'scenario'
    | 'flow-diagram'
    | 'requirements'
    | 'tips'
    | 'memory';

const SECTION_ORDER: {
    id: SectionId;
    key: keyof Pick<
        IQuestion,
        | 'simpleExplanation'
        | 'thanglishExplanation'
        | 'what'
        | 'why'
        | 'how'
        | 'seniorExplanation'
        | 'simpleExample'
        | 'realProjectExample'
        | 'interviewAnswer'
        | 'interviewAnswer1'
        | 'flowDiagram'
        | 'speakingPractice'
        | 'conceptAsStory'
        | 'scenarioQuestions'
        | 'memoryTrick'
        | 'requirements'
        | 'tips'
    >;
}[] = [
    { id: 'simple', key: 'simpleExplanation' },
    { id: 'thanglish', key: 'thanglishExplanation' },
    { id: 'what', key: 'what' },
    { id: 'why', key: 'why' },
    { id: 'how', key: 'how' },
    { id: 'senior', key: 'seniorExplanation' },
    { id: 'example', key: 'simpleExample' },
    { id: 'project', key: 'realProjectExample' },
    { id: 'interview', key: 'interviewAnswer' },
    { id: 'interview-1', key: 'interviewAnswer1' },
    { id: 'flow-diagram', key: 'flowDiagram' },
    { id: 'speaking', key: 'speakingPractice' },
    { id: 'story', key: 'conceptAsStory' },
    { id: 'scenario', key: 'scenarioQuestions' },
    { id: 'memory', key: 'memoryTrick' },
    { id: 'requirements', key: 'requirements' },
    { id: 'tips', key: 'tips' },
];

const getAvailableSections = (question: IQuestion): SectionId[] => {
    return SECTION_ORDER.filter(({ key }) => (question[key]?.length ?? 0) > 0).map(({ id }) => id);
};

/** Opens the first available section by default (also covers the single-section case). */
const getDefaultOpenSection = (question: IQuestion): SectionId | null => {
    return getAvailableSections(question)[0] ?? null;
};

interface IQuestionDetailProps {
    topic: ITopic;
    question: IQuestion;
}

export const QuestionDetail = ({ topic, question: baseQuestion }: IQuestionDetailProps) => {
    const { getQuestion, markCompleted, markInProgress } = useProgress();
    const question = getQuestion(baseQuestion);
    const markedRef = useRef(false);
    const { previousId, nextId } = getAdjacentQuestionIds(topic.id, question.id);
    const [openSection, setOpenSection] = useState<SectionId | null>(() => getDefaultOpenSection(question));
    const [sectionQuestionId, setSectionQuestionId] = useState(question.id);

    // Get sorted questions for progress tracking
    const topicQuestions = getTopicQuestionsInDisplayOrder(topic.id);
    const currentIndex = topicQuestions.findIndex((q) => q.id === question.id);
    const currentPosition = currentIndex >= 0 ? currentIndex + 1 : 0;
    const totalQuestions = topicQuestions.length;
    const remainingQuestions = totalQuestions - currentPosition;
    const completedQuestions = topicQuestions.filter((q) => getQuestion(q).status === 'completed').length;
    const subtopicId = getNodeSubtopicIdForQuestionId(question.id);
    const selectedSubtopic = topic.subtopics?.find((subtopic) => subtopic.id === subtopicId);
    const breadcrumbItems = selectedSubtopic
        ? [
              { label: topic.name, href: `/${topic.id}` },
              { label: selectedSubtopic.name, href: `/${topic.id}?subtopic=${selectedSubtopic.id}` },
          ]
        : [{ label: topic.name, href: `/${topic.id}` }];

    if (question.id !== sectionQuestionId) {
        setSectionQuestionId(question.id);
        setOpenSection(getDefaultOpenSection(question));
    }

    useEffect(() => {
        if (markedRef.current) {
            return;
        }
        markedRef.current = true;
        if (question.status === 'not-started') {
            queueMicrotask(() => markInProgress(question.id));
        }
    }, [question.id, question.status, markInProgress]);

    const statusLabel =
        question.status === 'completed'
            ? 'Completed'
            : question.status === 'in-progress'
              ? 'In Progress'
              : 'Not Started';

    const toggleSection = (id: SectionId) => {
        setOpenSection((current) => (current === id ? null : id));
    };

    return (
        <div className="mx-auto w-full max-w-4xl">
            <Breadcrumb items={breadcrumbItems} />
            <div className="mb-5">
                <Button variant="ghost" size="sm" asChild className="-ml-2 text-[15px]">
                    <Link href={`/${topic.id}`}>
                        <ArrowLeft className="size-4" aria-hidden="true" />
                        Back to {topic.name}
                    </Link>
                </Button>
            </div>

            <header className="lg:sticky lg:-top-8 z-30 mb-8 bg-background/95 backdrop-blur-sm -mx-4">
                <div className="px-4 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                        <h1 className="text-[1.75rem] leading-snug font-semibold tracking-tight text-foreground sm:text-3xl flex-1">
                            {question.title}
                        </h1>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                        <Button
                            type="button"
                            className="shrink-0 text-[15px]"
                            onClick={() => markCompleted(question.id)}
                            disabled={question.status === 'completed'}
                            aria-label={
                                question.status === 'completed'
                                    ? 'Question already completed'
                                    : 'Mark question as completed'
                            }
                        >
                            <Check className="size-4" aria-hidden="true" />
                            {question.status === 'completed' ? 'Completed' : 'Mark as completed'}
                        </Button>
                    </div>
                </div>
                <div className="px-4 pb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="outline" className={cn('text-xs', PRIORITY_CLASS[question.priority || 'low'])}>
                            {question.priority || 'Low'}
                        </Badge>
                        <Badge variant="outline" className={cn('text-xs', DIFFICULTY_CLASS[question.difficulty])}>
                            {question.difficulty}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                            {statusLabel}
                        </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">{currentPosition}</span>
                        <span>/</span>
                        <span>{totalQuestions}</span>
                        <span className="text-muted-foreground/60">·</span>
                        <span className="text-emerald-600 dark:text-emerald-400">{completedQuestions} completed</span>
                        <span className="text-muted-foreground/60">·</span>
                        <span className="text-amber-600 dark:text-amber-400">{remainingQuestions} remaining</span>
                    </div>
                </div>
            </header>

            <div className="flex flex-col gap-5">
                {question.simpleExplanation.length > 0 && (
                    <Section
                        id="simple"
                        title="Simple Explanation"
                        description="Beginner-friendly overview"
                        open={openSection === 'simple'}
                        onToggle={toggleSection}
                    >
                        <AnswerContent content={question.simpleExplanation} />
                    </Section>
                )}

                {question.requirements && question.requirements.length > 0 && (
                    <Section
                        id="requirements"
                        title="What is requirements?"
                        description="what is requirements?"
                        open={openSection === 'requirements'}
                        onToggle={toggleSection}
                    >
                        <AnswerContent content={question.requirements} />
                    </Section>
                )}

                {question.what && question.what.length > 0 && (
                    <Section
                        id="what"
                        title="What is this?"
                        description="what is this?"
                        open={openSection === 'what'}
                        onToggle={toggleSection}
                    >
                        <AnswerContent content={question.what} />
                    </Section>
                )}

                {question.why && question.why.length > 0 && (
                    <Section
                        id="why"
                        title="Why do we use this?"
                        description="Why do we use this?"
                        open={openSection === 'why'}
                        onToggle={toggleSection}
                    >
                        <AnswerContent content={question.why} />
                    </Section>
                )}

                {question.how && question.how.length > 0 && (
                    <Section
                        id="how"
                        title="How does it work"
                        description="how does it work"
                        open={openSection === 'how'}
                        onToggle={toggleSection}
                    >
                        <AnswerContent content={question.how} />
                    </Section>
                )}

                {question.interviewAnswer.length > 0 && (
                    <Section
                        id="interview"
                        title="Interview Answer"
                        description="Polished, interview-ready response"
                        open={openSection === 'interview'}
                        onToggle={toggleSection}
                    >
                        <AnswerContent content={question.interviewAnswer} />
                    </Section>
                )}

                {question?.interviewAnswer1 && question.interviewAnswer1.length > 0 && (
                    <Section
                        id="interview-1"
                        title="Interview Answer 1"
                        description="Polished, interview-ready response"
                        open={openSection === 'interview-1'}
                        onToggle={toggleSection}
                    >
                        <AnswerContent content={question.interviewAnswer1} />
                    </Section>
                )}
                {question.thanglishExplanation && question.thanglishExplanation.length > 0 && (
                    <Section
                        id="thanglish"
                        title="Thanglish Explanation"
                        description="Detail explanation"
                        open={openSection === 'thanglish'}
                        onToggle={toggleSection}
                        showDescription={true}
                    >
                        <AnswerContent content={question.thanglishExplanation} />
                    </Section>
                )}

                {question.flowDiagram && question.flowDiagram.length > 0 && (
                    <Section
                        id="flow-diagram"
                        title="Flow Diagram"
                        description="Detail explanation"
                        open={openSection === 'flow-diagram'}
                        onToggle={toggleSection}
                    >
                        <AnswerContent content={question.flowDiagram} />
                    </Section>
                )}

                {question.seniorExplanation.length > 0 && (
                    <Section
                        id="senior"
                        title="Senior-Level Explanation"
                        description="Nuanced, interview-depth perspective"
                        open={openSection === 'senior'}
                        onToggle={toggleSection}
                    >
                        <AnswerContent content={question.seniorExplanation} />
                    </Section>
                )}

                {question.simpleExample.length > 0 && (
                    <Section
                        id="example"
                        title="Simple Example"
                        description="Minimal code snippet"
                        open={openSection === 'example'}
                        onToggle={toggleSection}
                    >
                        <AnswerContent content={question.simpleExample} />
                    </Section>
                )}

                {question.realProjectExample.length > 0 && (
                    <Section
                        id="project"
                        title="Real Project Example"
                        description="How this shows up in production"
                        open={openSection === 'project'}
                        onToggle={toggleSection}
                    >
                        <AnswerContent content={question.realProjectExample} />
                    </Section>
                )}

                {question?.conceptAsStory?.length && question.conceptAsStory.length > 0 && (
                    <Section
                        id="story"
                        title="Concept as Story"
                        description="How this shows up in production"
                        open={openSection === 'story'}
                        onToggle={toggleSection}
                    >
                        <AnswerContent content={question.conceptAsStory} />
                    </Section>
                )}

                {question?.scenarioQuestions && question.scenarioQuestions.length > 0 && (
                    <Section
                        id="scenario"
                        title="Scenario Questions"
                        description="Scenario questions"
                        open={openSection === 'scenario'}
                        onToggle={toggleSection}
                    >
                        <AnswerContent content={question.scenarioQuestions} />
                    </Section>
                )}

                {question?.speakingPractice?.length && question.speakingPractice.length > 0 && (
                    <Section
                        id="speaking"
                        title="Speaking Practice"
                        description="How this shows up in production"
                        open={openSection === 'speaking'}
                        onToggle={toggleSection}
                    >
                        <AnswerContent content={question.speakingPractice} />
                    </Section>
                )}

                {question?.memoryTrick?.length && question.memoryTrick.length > 0 && (
                    <Section
                        id="memory"
                        title="Memory Trick"
                        description="Shop memory trick"
                        open={openSection === 'memory'}
                        onToggle={toggleSection}
                    >
                        <AnswerContent content={question.memoryTrick} />
                    </Section>
                )}

                {question?.tips?.length && question.tips.length > 0 && (
                    <Section
                        id="tips"
                        title="Interview Tips"
                        description="Interview tips"
                        open={openSection === 'tips'}
                        onToggle={toggleSection}
                    >
                        <AnswerContent content={question.tips} />
                    </Section>
                )}
            </div>

            <nav
                aria-label="Question pagination"
                className="mt-10 flex items-center justify-between gap-3 border-t border-border/70 pt-6"
            >
                {previousId ? (
                    <Button variant="outline" asChild className="text-[15px]">
                        <Link href={`/${topic.id}/${previousId}`}>
                            <ArrowLeft className="size-4" aria-hidden="true" />
                            Previous
                        </Link>
                    </Button>
                ) : (
                    <span />
                )}
                {nextId ? (
                    <Button variant="outline" asChild className="text-[15px]">
                        <Link href={`/${topic.id}/${nextId}`}>
                            Next
                            <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
                    </Button>
                ) : (
                    <span />
                )}
            </nav>
        </div>
    );
};

interface ISectionProps {
    id: SectionId;
    title: string;
    description: string;
    open: boolean;
    onToggle: (id: SectionId) => void;
    children: ReactNode;
    showDescription?: boolean;
}

const Section = ({ id, title, description, open, onToggle, children, showDescription = false }: ISectionProps) => {
    const panelId = useId();
    const headerId = useId();

    return (
        <Card
            className={cn(
                'card-premium overflow-hidden rounded-xl ring-0 transition-all duration-300',
                open && 'border-primary/20 shadow-md',
            )}
        >
            <CardHeader className="gap-0 p-0">
                <button
                    type="button"
                    id={headerId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => onToggle(id)}
                    className={cn(
                        'flex w-full cursor-pointer items-start justify-between gap-4 px-6 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    )}
                >
                    <div className="min-w-0">
                        <CardTitle>
                            <h2 className="text-lg font-medium tracking-tight text-foreground">{title}</h2>
                        </CardTitle>
                        <CardDescription
                            className={`mt-1.5 text-[14px] leading-relaxed ${showDescription ? 'block' : 'hidden'}`}
                        >
                            {description}
                        </CardDescription>
                    </div>
                    <ChevronDown
                        className={cn(
                            'mt-1 size-5 shrink-0 text-muted-foreground transition-transform duration-200',
                            open && 'rotate-180 text-primary',
                        )}
                        aria-hidden="true"
                    />
                </button>
            </CardHeader>
            {open ? (
                <CardContent
                    id={panelId}
                    role="region"
                    aria-labelledby={headerId}
                    className="animate-in fade-in-0 slide-in-from-top-1 border-t border-border/60 pt-5 pb-6 text-[15.5px] leading-7 text-foreground/90 duration-200"
                >
                    {children}
                </CardContent>
            ) : null}
        </Card>
    );
};
