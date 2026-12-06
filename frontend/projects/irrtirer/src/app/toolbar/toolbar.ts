import { UpperCasePipe } from '@angular/common';
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { MatRadioButton, MatRadioChange, MatRadioGroup } from '@angular/material/radio';
import { Store } from '@ngrx/store';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { IdsFlatButton, IdsFlatLink } from 'irr-design-system/action';
import { IdsIcon } from 'irr-design-system/icon';
import { IdsMenu, IdsMenuTrigger } from 'irr-design-system/menu';
import { IdsTopNav } from 'irr-design-system/top-nav';
import { ThemeMode } from '../core/models/user-preferences.interface';
import { ThemeSwitcher } from '../core/services/theme-switcher/theme-switcher';
import { UserPreferencesActions } from '../core/state/user-preferences/user-preferences.actions';

@Component({
    selector: 'app-toolbar',
    imports: [UpperCasePipe, IdsIcon, MatRadioGroup, MatRadioButton, TranslatePipe, IdsFlatButton, IdsFlatLink, IdsTopNav, IdsMenu, IdsMenuTrigger],
    template: `
        <span class="mr-8 text-xl font-medium tracking-wide text-(--ids-color-text-strong)">{{ 'title' | translate }}</span>

        <ids-top-nav [ariaLabel]="'toolbar.navigation' | translate">
            <ids-flat-link link="/tool"> {{ 'toolbar.editor' | translate }} </ids-flat-link>
            <ids-flat-link link="/project"> {{ 'aboutProject.header' | translate }} </ids-flat-link>
            <ids-flat-link link="/author"> {{ 'aboutAuthor.header' | translate }} </ids-flat-link>
        </ids-top-nav>

        <span class="flex-1"></span>

        <ids-flat-link link="https://github.com/TukanHan/irrtirer" linkType="external">
            <ids-icon class="brand-icon" svg="github" />
            {{ 'toolbar.sourceCode' | translate }}
        </ids-flat-link>

        <ids-flat-link link="https://tukanhan.github.io/irrtirer/storybook/" linkType="external">
            <ids-icon class="brand-icon" svg="storybook" />
            {{ 'toolbar.designSystem' | translate }}
        </ids-flat-link>

        <ids-flat-link link="https://www.linkedin.com/in/patrykzbiciak/" linkType="external">
            <ids-icon class="brand-icon" svg="linkedin" />
            {{ 'toolbar.author' | translate }}
        </ids-flat-link>

        <span class="mx-1 h-5 w-px shrink-0 bg-(--ids-color-border-control-hover)" aria-hidden="true"></span>

        <ids-flat-button class="toolbar-item" [ariaLabel]="'toolbar.language' | translate" [idsMenuTriggerFor]="menu">
            <ids-icon class="icon-weight-300" name="translate" />
            <span class="min-w-5">{{ selectedLanguage() | uppercase }}</span>
        </ids-flat-button>

        <ids-flat-button
            class="toolbar-item"
            [ariaLabel]="(themeMode() === 'dark' ? 'toolbar.theme.toLight' : 'toolbar.theme.toDark') | translate"
            (clicked)="toggleTheme()"
        >
            <ids-icon class="icon-weight-300" [name]="themeMode() === 'dark' ? 'dark_mode' : 'light_mode'" />
        </ids-flat-button>

        <ids-menu #menu panelClass="[--ids-menu-padding:0.5rem_1rem]">
            <mat-radio-group class="lang-radio-group" (change)="languageChanged($event)" [value]="selectedLanguage()">
                <mat-radio-button value="pl" class="lang-radio">
                    {{ 'toolbar.languages.polish' | translate }}
                    <ids-icon svg="pl" />
                </mat-radio-button>
                <mat-radio-button value="en" class="lang-radio">
                    {{ 'toolbar.languages.english' | translate }}
                    <ids-icon svg="gb" />
                </mat-radio-button>
            </mat-radio-group>
        </ids-menu>
    `,
    styleUrl: './toolbar.scss',
})
export class Toolbar implements OnInit {
    private readonly translate = inject(TranslateService);

    private readonly themeSwitcher = inject(ThemeSwitcher);

    private readonly destroyRef = inject(DestroyRef);

    private readonly store = inject(Store);

    protected readonly selectedLanguage = signal<string>(this.translate.getCurrentLang() ?? 'pl');

    protected readonly themeMode = toSignal<ThemeMode>(this.themeSwitcher.theme$);

    public ngOnInit(): void {
        this.translate.onLangChange
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((languageChange) => this.selectedLanguage.set(languageChange.lang));
    }

    protected languageChanged(selected: MatRadioChange<string>): void {
        this.translate.use(selected.value);
        this.store.dispatch(UserPreferencesActions.languageChanged({ lang: selected.value }));
    }

    protected toggleTheme(): void {
        const nextState = this.themeMode() === 'dark' ? 'light' : 'dark';
        this.themeSwitcher.changeTheme(nextState);
    }
}
