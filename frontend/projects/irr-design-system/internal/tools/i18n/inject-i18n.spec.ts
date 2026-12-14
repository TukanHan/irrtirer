import { Signal, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { IDS_LANGUAGE, IdsI18nOverrides, provideIdsI18n } from 'irr-design-system/i18n';
import { createIdsI18n } from './create-i18n';
import { injectIdsI18n } from './inject-i18n';

const I18N = createIdsI18n({
    en: { close: 'Close', next: 'Next' },
    pl: { close: 'Zamknij', next: 'Dalej' },
});

describe('injectIdsI18n', () => {
    const language = signal('pl');

    function setup(overrides: IdsI18nOverrides<typeof I18N.builtIn.en> = {}): Signal<typeof I18N.builtIn.en> {
        TestBed.configureTestingModule({
            providers: [{ provide: IDS_LANGUAGE, useValue: language }, provideIdsI18n(I18N, overrides)],
        });
        return TestBed.runInInjectionContext(() => injectIdsI18n(I18N));
    }

    beforeEach(() => language.set('pl'));

    it('follows the current language', () => {
        const texts = setup();
        expect(texts().close).toBe('Zamknij');

        language.set('en');
        expect(texts().close).toBe('Close');
    });

    it('falls back to en for a missing language', () => {
        language.set('de');
        expect(setup()().close).toBe('Close');
    });

    it('adds a language and falls back to en for its missing phrases', () => {
        language.set('de');
        expect(setup({ de: { close: 'Schließen' } })()).toEqual({ close: 'Schließen', next: 'Next' });
    });

    it('overrides a built-in phrase', () => {
        expect(setup({ pl: { close: 'Zamknij okno' } })()).toEqual({ close: 'Zamknij okno', next: 'Dalej' });
    });
});
