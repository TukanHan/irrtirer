import { BreakpointObserver } from '@angular/cdk/layout';
import { UpperCasePipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { map } from 'rxjs';
import { IdsFlatButton, IdsFlatLink } from 'irr-design-system/action';
import { IdsIcon } from 'irr-design-system/icon';
import { IdsMenu, IdsMenuRadioGroup, IdsMenuRadioItem, IdsMenuTrigger } from 'irr-design-system/menu';
import { IdsTooltip } from 'irr-design-system/tooltip';
import { IdsTopNav } from 'irr-design-system/top-nav';
import { ThemePreference } from '../core/models/user-preferences.interface';
import { ThemeSwitcher } from '../core/services/theme-switcher/theme-switcher';
import { UserPreferencesActions } from '../core/state/user-preferences/user-preferences.actions';

const themeOptions: { preference: ThemePreference; icon: string; switchLabel: string }[] = [
    { preference: 'dark', icon: 'dark_mode', switchLabel: 'toolbar.theme.toDark' },
    { preference: 'light', icon: 'light_mode', switchLabel: 'toolbar.theme.toLight' },
    { preference: 'system', icon: 'contrast', switchLabel: 'toolbar.theme.toSystem' },
];

@Component({
    selector: 'app-toolbar',
    host: { class: 'overflow-hidden border-b border-line-bar bg-bar' },
    imports: [
        UpperCasePipe,
        IdsIcon,
        TranslatePipe,
        IdsFlatButton,
        IdsFlatLink,
        IdsTopNav,
        IdsMenu,
        IdsMenuRadioGroup,
        IdsMenuRadioItem,
        IdsMenuTrigger,
        IdsTooltip,
    ],
    template: `
        <span class="mr-8 text-xl font-medium tracking-wide text-fg-strong">{{ 'title' | translate }}</span>

        <ids-top-nav [ariaLabel]="'toolbar.navigation' | translate">
            <ids-flat-link link="/tool"> {{ 'toolbar.editor' | translate }} </ids-flat-link>
            <ids-flat-link link="/project"> {{ 'aboutProject.header' | translate }} </ids-flat-link>
        </ids-top-nav>

        <span class="flex-1"></span>

        @for (externalLink of externalLinks; track externalLink.link) {
            <ids-flat-link [link]="externalLink.link" linkType="external" [idsTooltip]="compact() ? (externalLink.label | translate) : ''">
                <ids-icon class="brand-icon" [svg]="externalLink.icon" />
                <span [class.sr-only]="compact()">{{ externalLink.label | translate }}</span>
            </ids-flat-link>
        }

        <span class="mx-1 h-5 w-px shrink-0 bg-(--ids-color-border-control-hover)" aria-hidden="true"></span>

        <ids-flat-button
            class="toolbar-item"
            [ariaLabel]="'toolbar.language' | translate"
            [idsMenuTriggerFor]="menu"
            [idsTooltip]="compact() ? ('toolbar.language' | translate) : ''"
        >
            <ids-icon class="icon-weight-300" name="translate" />
            @if (!compact()) {
                <span class="min-w-5">{{ selectedLanguage() | uppercase }}</span>
            }
        </ids-flat-button>

        <ids-flat-button
            class="toolbar-item"
            [ariaLabel]="nextTheme().switchLabel | translate"
            [idsTooltip]="nextTheme().switchLabel | translate"
            (clicked)="toggleTheme()"
        >
            <ids-icon class="icon-weight-300" [name]="currentTheme().icon" />
        </ids-flat-button>

        <ids-menu #menu>
            <ids-menu-radio-group
                [ariaLabel]="'toolbar.languageGroup' | translate"
                [value]="selectedLanguage()"
                (valueChange)="languageChanged($event)"
            >
                @for (language of languages; track language.code) {
                    <ids-menu-radio-item [value]="language.code">
                        <span class="w-6 text-xs font-medium text-fg-secondary uppercase" aria-hidden="true">{{ language.code }}</span>
                        <span [lang]="language.code">{{ language.name }}</span>
                    </ids-menu-radio-item>
                }
            </ids-menu-radio-group>
        </ids-menu>
    `,
    styleUrl: './toolbar.scss',
})
export class Toolbar implements OnInit {
    private readonly translate = inject(TranslateService);

    private readonly themeSwitcher = inject(ThemeSwitcher);

    private readonly destroyRef = inject(DestroyRef);

    private readonly store = inject(Store);

    protected readonly externalLinks = [
        { link: 'https://github.com/TukanHan/irrtirer', icon: 'github', label: 'toolbar.sourceCode' },
        { link: 'https://tukanhan.github.io/irrtirer/storybook/', icon: 'storybook', label: 'toolbar.designSystem' },
        { link: 'https://www.linkedin.com/in/patrykzbiciak/', icon: 'linkedin', label: 'toolbar.author' },
    ];

    protected readonly languages = [
        { code: 'pl', name: 'Polski' },
        { code: 'en', name: 'English' },
    ];

    protected readonly compact = toSignal(
        inject(BreakpointObserver)
            .observe('(width < 800px)')
            .pipe(map((state) => state.matches)),
        { initialValue: false },
    );

    protected readonly selectedLanguage = signal<string>(this.translate.getCurrentLang() ?? 'pl');

    private readonly themeIndex = computed(() => themeOptions.findIndex((option) => option.preference === this.themeSwitcher.preference()));

    protected readonly currentTheme = computed(() => themeOptions[this.themeIndex()]);

    protected readonly nextTheme = computed(() => themeOptions[(this.themeIndex() + 1) % themeOptions.length]);

    public ngOnInit(): void {
        this.translate.onLangChange
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((languageChange) => this.selectedLanguage.set(languageChange.lang));
    }

    protected languageChanged(lang: string): void {
        this.translate.use(lang);
        this.store.dispatch(UserPreferencesActions.languageChanged({ lang }));
    }

    protected toggleTheme(): void {
        this.themeSwitcher.changePreference(this.nextTheme().preference);
    }
}
