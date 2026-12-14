import { LOCALE_ID, Signal, signal } from '@angular/core';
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

    it('falls back from a regional code to its language', () => {
        language.set('pl-PL');

        expect(setup()().close).toBe('Zamknij');
    });

    it('prefers a regional phrase over the language one', () => {
        language.set('de-CH');

        const texts = setup({ de: { close: 'Schließen', next: 'Weiter' }, 'de-CH': { close: 'Schliessen' } });

        expect(texts()).toEqual({ close: 'Schliessen', next: 'Weiter' });
    });

    it('takes the language from LOCALE_ID by default', () => {
        TestBed.configureTestingModule({ providers: [{ provide: LOCALE_ID, useValue: 'pl-PL' }] });

        const texts = TestBed.runInInjectionContext(() => injectIdsI18n(I18N));

        expect(texts().close).toBe('Zamknij');
    });

    it('keeps the built-in phrase when an override is undefined', () => {
        expect(setup({ pl: { close: undefined } })().close).toBe('Zamknij');
    });

    it('lets a later provider override an earlier one', () => {
        TestBed.configureTestingModule({
            providers: [
                { provide: IDS_LANGUAGE, useValue: language },
                provideIdsI18n(I18N, { pl: { close: 'Ipsum', next: 'Dolor' } }),
                provideIdsI18n(I18N, { pl: { close: 'Amet' } }),
            ],
        });

        const texts = TestBed.runInInjectionContext(() => injectIdsI18n(I18N));

        expect(texts()).toEqual({ close: 'Amet', next: 'Dolor' });
    });

    it('overrides a built-in phrase', () => {
        expect(setup({ pl: { close: 'Zamknij okno' } })()).toEqual({ close: 'Zamknij okno', next: 'Dalej' });
    });
});
