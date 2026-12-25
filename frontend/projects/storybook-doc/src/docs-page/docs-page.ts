import { Controls, Description, DocsContext, Primary, Stories, Subtitle, Title } from '@storybook/addon-docs/blocks';
import { createElement, Fragment, type ReactElement, useContext } from 'react';

/**
 * Autodocs page that shows every story once: a first story with controls is the playground at the top,
 * and a file whose first story has its controls disabled is a plain list of stories.
 */
export function DocsPage(): ReactElement {
    const [firstStory] = useContext(DocsContext).componentStories();
    const hasPlayground = !firstStory.parameters['controls']?.disable;

    return createElement(
        Fragment,
        null,
        createElement(Title),
        createElement(Subtitle),
        createElement(Description, { of: 'meta' }),
        hasPlayground && createElement(Description, { of: firstStory.moduleExport }),
        hasPlayground && createElement(Primary),
        hasPlayground && createElement(Controls),
        createElement(Stories, { includePrimary: !hasPlayground }),
    );
}
