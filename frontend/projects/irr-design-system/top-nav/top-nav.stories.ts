import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, provideRouter, Router, RouterOutlet, withHashLocation } from '@angular/router';
import { applicationConfig, componentWrapperDecorator, moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { filter, map } from 'rxjs';
import { IdsFlatLink } from 'irr-design-system/action';
import { elem } from 'storybook-doc/template-builder';
import { IdsTopNav } from './top-nav';

@Component({
    template: `<code>{{ currentUrl() }}</code>`,
})
class TopNavDestinationStory {
    private readonly router = inject(Router);

    protected readonly currentUrl = toSignal(
        this.router.events.pipe(
            filter((event): event is NavigationEnd => event instanceof NavigationEnd),
            map((event) => event.urlAfterRedirects),
        ),
        { initialValue: this.router.url },
    );
}

const meta: Meta<IdsTopNav> = {
    title: 'Design System/Top Nav',
    component: IdsTopNav,
    subcomponents: { IdsFlatLink },
    tags: ['autodocs', 'archetype:group'],
    decorators: [
        applicationConfig({
            providers: [
                provideRouter(
                    [
                        { path: '', pathMatch: 'full', redirectTo: 'aldoria' },
                        { path: '**', component: TopNavDestinationStory },
                    ],
                    withHashLocation(),
                ),
            ],
        }),
        moduleMetadata({
            imports: [IdsFlatLink, TopNavDestinationStory, RouterOutlet],
        }),
        // The router outlet only shows where a link navigates, so it stays out of the code snippet.
        componentWrapperDecorator(
            (story) => `
                ${story}
                <br />
                <router-outlet />
            `,
        ),
    ],
    parameters: {
        docs: { source: { excludeDecorators: true } },
    },
};

export default meta;
type Story = StoryObj<IdsTopNav>;

export const Default: Story = {
    args: {
        ariaLabel: 'Lorem ipsum',
    },
    render: (args) => ({
        props: args,
        template: elem('ids-top-nav')
            .withInput('ariaLabel', args.ariaLabel, '')
            .withContent(
                elem('ids-flat-link').withInput('link', '/aldoria').withContent('Aldoria'),
                elem('ids-flat-link').withInput('link', '/velmora').withContent('Velmora'),
                elem('ids-flat-link').withInput('link', '/kharzun').withContent('Kharzun'),
            )
            .build(),
    }),
};
