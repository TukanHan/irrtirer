import { computed, effect, inject, Injector, Service, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { ThemeMode, ThemePreference } from '../../models/user-preferences.interface';
import { UserPreferencesActions } from '../../state/user-preferences/user-preferences.actions';
import { selectThemePreference } from '../../state/user-preferences/user-preferences.selectors';

@Service()
export class ThemeSwitcher {
    private readonly store = inject(Store);

    private readonly injector = inject(Injector);

    private readonly systemTheme = signal<ThemeMode>('dark');

    private readonly savedPreference = this.store.selectSignal(selectThemePreference);

    public readonly preference = computed<ThemePreference>(() => this.savedPreference() ?? 'dark');

    public readonly theme = computed<ThemeMode>(() => {
        const preference = this.preference();
        return preference === 'system' ? this.systemTheme() : preference;
    });

    public init(): void {
        const systemLightQuery = window.matchMedia('(prefers-color-scheme: light)');
        const updateSystemTheme = (): void => this.systemTheme.set(systemLightQuery.matches ? 'light' : 'dark');
        updateSystemTheme();
        systemLightQuery.addEventListener('change', updateSystemTheme);

        effect(() => (document.documentElement.dataset['theme'] = this.theme()), { injector: this.injector });
    }

    public changePreference(theme: ThemePreference): void {
        this.store.dispatch(UserPreferencesActions.themeChanged({ theme }));
    }
}
