'use client';

import { InlineMarkup } from '@/components/InlineMarkup';
import { formatCode } from '@/components/FormatCode';
import type { AnswerContent as AnswerContentType, ContentBlock, IAnswerPoint } from '@/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Image from 'next/image';
import React from 'react';
import { MoveDown } from 'lucide-react';

interface IAnswerContentProps {
    content: AnswerContentType;
}

export const AnswerContent = ({ content }: IAnswerContentProps) => {
    if (content.length === 0) {
        return null;
    }

    return (
        <div className="flex flex-col gap-4">
            {content.map((point, index) => (
                <AnswerPoint key={point.label ?? index} point={point} keyIndex={index} arrayLength={content.length} />
            ))}
        </div>
    );
};

const AnswerPoint = ({
    point,
    keyIndex,
    arrayLength,
}: {
    point: IAnswerPoint;
    keyIndex: number;
    arrayLength: number;
}) => {
    return (
        <ul className="flex flex-col gap-2 px-1 font-nunito-sans font-medium">
            {point.blocks.map((block, index) => {
                const isFirst = index === 0;

                if (block.type === 'paragraph' && isFirst && point.label) {
                    return (
                        <li key={`${block.type}-${index}`} className="flex gap-2.5">
                            {arrayLength > 1 ? (
                                <div className="shrink-0 text-[14px] font-bold tracking-wide text-primary/80">
                                    {keyIndex + 1}.
                                </div>
                            ) : null}
                            <div className="min-w-0 leading-7 text-foreground/90">
                                <InlineMarkup text={block.text} />
                            </div>
                        </li>
                    );
                }

                return (
                    <li key={`${block.type}-${index}`} className="ml-4 flex flex-col gap-2">
                        {isFirst && point.label ? (
                            <p>
                                <span className="text-[13px] font-semibold tracking-wide text-primary/80">
                                    {keyIndex + 1}.
                                </span>
                            </p>
                        ) : null}
                        <ContentBlockView block={block} contentLength={arrayLength} />
                    </li>
                );
            })}
        </ul>
    );
};

const ContentBlockView = ({ block, contentLength }: { block: ContentBlock; contentLength: number }) => {
    if (block.type === 'paragraph') {
        return (
            <p className="leading-7 text-foreground/90">
                <InlineMarkup text={block.text} />
            </p>
        );
    }

    if (block.type === 'heading') {
        return (
            <p className="font-semibold text-foreground px-1">
                <InlineMarkup text={block.text} />
            </p>
        );
    }

    if (block.type === 'code') {
        return (
            <pre className="overflow-x-auto rounded-xl border border-border/70 bg-surface-elevated p-5 font-mono text-[13.5px] leading-relaxed text-foreground shadow-inner dark:bg-black/35 dark:text-slate-100">
                <code>{formatCode(block.text)}</code>
            </pre>
        );
    }

    if (block.type === 'highlight') {
        return (
            <p className="rounded-xl border border-amber-500/20 border-l-[3px] text-sm border-l-amber-500/70 bg-amber-500/10 px-4 py-3 text-foreground dark:bg-amber-400/10">
                <InlineMarkup text={block.text} />
            </p>
        );
    }

    if (block.type === 'link') {
        return (
            <div className="text-foreground/90 flex items-center gap-2">
                <h2 className="text-sm font-bold">Refer this link:</h2>
                <a href={block.text} target="_blank" rel="noopener noreferrer" className="text-primary text-base">
                    {block.text}
                </a>
            </div>
        );
    }

    if (block.type === 'keywords') {
        return (
            <ul className="flex flex-wrap gap-2">
                {block.items.map((item) => (
                    <li
                        key={item}
                        className="rounded-full border border-primary/15 bg-primary/10 px-3 py-1 text-[13px] font-medium text-primary"
                    >
                        {item}
                    </li>
                ))}
            </ul>
        );
    }

    if (block.type === 'image') {
        return (
            <Image
                src={block.url}
                alt="Answer illustration"
                className="max-w-full rounded-xl mt-3"
                loading={block.loading}
            />
        );
    }

    if (block.type === 'markdown') {
        return (
            <ul className="flex flex-col gap-2 items-center">
                {block.items.map((list, index) => (
                    <React.Fragment key={list.title}>
                        <li className="rounded-xl flex flex-col text-center border border-primary/15 bg-primary/10 px-12 py-2 gap-1 dark:text-white">
                            <span className="font-bold text-base">{list.title}</span>
                            <span className="font-medium text-sm italic">{list.description}</span>
                        </li>
                        {index < block.items.length - 1 && <MoveDown />}
                    </React.Fragment>
                ))}
            </ul>
        );
    }

    if (block.type === 'table') {
        return (
            <section className="flex flex-col gap-4 mt-2">
                <h3 className="px-1 text-base font-bold">{block.content.title}:</h3>
                <div className="overflow-hidden rounded-sm border border-border/70 bg-surface-elevated">
                    <Table className="min-w-[32rem]" aria-label={block.content.title}>
                        <TableHeader>
                            <TableRow className="bg-muted/50 hover:bg-muted/50">
                                <TableHead scope="col">{block.content.toolA}</TableHead>
                                <TableHead scope="col">{block.content.toolB}</TableHead>
                                {block.content.toolC && <TableHead scope="col">{block.content.toolC}</TableHead>}
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {block.content.comparison.map((row, index) => (
                                <TableRow key={`${row.toolA}-${row.toolB}-${index}`}>
                                    <TableCell>{row.toolA}</TableCell>
                                    <TableCell>{row.toolB}</TableCell>
                                    {row.toolC && <TableCell>{row.toolC}</TableCell>}
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </section>
        );
    }

    return (
        <ul
            className={`${block.type === 'sub-items' ? 'list-decimal pl-10' : 'list-disc marker:text-primary/50'} space-y-1.5  ${contentLength > 1 ? 'ml-5 pl-4' : 'pl-3'}`}
        >
            {block.items.map((item) => (
                <li key={item} className="text-foreground/90">
                    <InlineMarkup text={item} />
                </li>
            ))}
        </ul>
    );
};
