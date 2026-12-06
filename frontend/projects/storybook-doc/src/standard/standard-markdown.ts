import { Markdown } from '@storybook/addon-docs/blocks';
import { type AnchorHTMLAttributes, createElement, type MouseEvent, type ReactElement } from 'react';
import { SELECT_STORY } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';

const STANDARD_DOCS_ID = 'design-system-standard';

/** Renders a standard page; links to other standard files open their Storybook pages. */
export function StandardMarkdown({ children }: { children: string }): ReactElement {
    return createElement(Markdown, { options: { overrides: { a: StandardLink } }, children });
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
