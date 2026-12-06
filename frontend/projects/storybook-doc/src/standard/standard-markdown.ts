import { Markdown } from '@storybook/addon-docs/blocks';
import { type AnchorHTMLAttributes, Children, createElement, type HTMLAttributes, isValidElement, type MouseEvent, type ReactElement } from 'react';
import { SELECT_STORY } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';
import './standard-markdown.css';

const STANDARD_DOCS_ID = 'design-system-standard';

/**
 * Renders pages of the ids standard only: links to other standard files open their Storybook pages
 * and a rule's level (`## name · MUST`) is shown as a badge, so anchors and the TOC use the rule name alone.
 */
export function StandardMarkdown({ children }: { children: string }): ReactElement {
    return createElement(Markdown, { options: { overrides: { a: StandardLink, h2: RuleHeading, p: RuleCheck } }, children });
}

function RuleHeading({ children, ...props }: HTMLAttributes<HTMLHeadingElement>): ReactElement {
    const rule = /^(.+) · (MUST|SHOULD)$/.exec(String(children));
    if (!rule) {
        return createElement('h2', props, children);
    }
    const [, name, level] = rule;
    return createElement('h2', { ...props, id: name, 'data-level': level }, name);
}

function RuleCheck({ children, ...props }: HTMLAttributes<HTMLParagraphElement>): ReactElement {
    const [first, ...rest] = Children.toArray(children);
    const tools = isValidElement<{ children?: unknown }>(first) && /^Check \((.+)\)[:.]$/.exec(String(first.props.children))?.[1];
    if (!tools) {
        return createElement('p', props, children);
    }
    const tags = tools.split(',').map((tool) => createElement('span', { key: tool, className: 'rule-check-tool' }, tool.trim()));
    return createElement('p', { ...props, className: 'rule-check' }, createElement('strong', null, 'Check'), ...tags, ...rest);
}

function StandardLink({ href = '', ...props }: AnchorHTMLAttributes<HTMLAnchorElement>): ReactElement {
    const page = /^([\w-]+)\.md$/.exec(href)?.[1].toLowerCase();
    if (!page) {
        return createElement('a', { href, ...props });
    }
    const storyId = `${STANDARD_DOCS_ID}--${page === 'readme' ? 'overview' : page}`;
    return createElement('a', {
        ...props,
        href: `./?path=/docs/${storyId}`,
        target: '_top',
        onClick: (event: MouseEvent) => selectWithoutReload(event, storyId),
    });
}

function selectWithoutReload(event: MouseEvent, storyId: string): void {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
    }
    event.preventDefault();
    addons.getChannel().emit(SELECT_STORY, { storyId, viewMode: 'docs' });
    window.scrollTo(0, 0);
}
