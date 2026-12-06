import { TestBed } from '@angular/core/testing';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { ThemePreference } from '../../models/user-preferences.interface';
import { UserPreferencesActions } from '../../state/user-preferences/user-preferences.actions';
import { selectThemePreference } from '../../state/user-preferences/user-preferences.selectors';
import { ThemeSwitcher } from './theme-switcher';

class FakeMediaQueryList {
    public matches = false;

    private listener?: () => void;

    public addEventListener(_type: string, listener: () => void): void {
        this.listener = listener;
    }

    public removeEventListener(): void {
        this.listener = undefined;
    }

    public change(matches: boolean): void {
        this.matches = matches;
        this.listener?.();
    }
}

describe('ThemeSwitcher', () => {
    const originalMatchMedia = window.matchMedia;
    let systemLightQuery: FakeMediaQueryList;
    let store: MockStore;

    beforeEach(() => {
        systemLightQuery = new FakeMediaQueryList();
        window.matchMedia = (() => systemLightQuery) as unknown as typeof window.matchMedia;

        TestBed.configureTestingModule({
            providers: [provideMockStore()],
        });
        store = TestBed.inject(MockStore);
    });

    afterEach(() => {
        window.matchMedia = originalMatchMedia;
        delete document.documentElement.dataset['theme'];
    });

    function initWith(preference: ThemePreference | undefined): ThemeSwitcher {
        store.overrideSelector(selectThemePreference, preference);
        const service = TestBed.inject(ThemeSwitcher);
        service.init();
        TestBed.tick();
        return service;
    }

    it('applies the dark theme when no preference is saved, even if the system prefers light', () => {
        systemLightQuery.matches = true;

        const service = initWith(undefined);

        expect(service.preference()).toBe('dark');
        expect(document.documentElement.dataset['theme']).toBe('dark');
    });

    it.each([
        { preference: 'dark', expected: 'dark' },
        { preference: 'light', expected: 'light' },
    ] as const)('applies the saved $preference preference', ({ preference, expected }) => {
        systemLightQuery.matches = preference === 'dark';

        initWith(preference);

        expect(document.documentElement.dataset['theme']).toBe(expected);
    });

    it('follows the system theme, also when it changes later', () => {
        systemLightQuery.matches = true;
        initWith('system');
        expect(document.documentElement.dataset['theme']).toBe('light');

        systemLightQuery.change(false);
        TestBed.tick();

        expect(document.documentElement.dataset['theme']).toBe('dark');
    });

    it('stores a changed preference', () => {
        const service = initWith(undefined);
        const dispatched: unknown[] = [];
        store.scannedActions$.subscribe((action) => dispatched.push(action));

        service.changePreference('system');

        expect(dispatched).toContainEqual(UserPreferencesActions.themeChanged({ theme: 'system' }));
    });
});
