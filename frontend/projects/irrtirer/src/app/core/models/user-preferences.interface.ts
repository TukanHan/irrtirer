export type ThemeMode = 'light' | 'dark';

export type ThemePreference = ThemeMode | 'system';

export interface UserPreferences {
    lang?: string;
    theme?: ThemePreference;
}
