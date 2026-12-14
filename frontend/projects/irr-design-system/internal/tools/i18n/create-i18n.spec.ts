import { createIdsI18n } from './create-i18n';

describe('createIdsI18n', () => {
    it('requires the same phrases in every built-in language', () => {
        // @ts-expect-error pl misses a phrase
        expect(createIdsI18n({ en: { close: 'a', next: 'b' }, pl: { close: 'c' } })).toBeTruthy();
        // @ts-expect-error pl has an extra phrase
        expect(createIdsI18n({ en: { close: 'a' }, pl: { close: 'c', next: 'd' } })).toBeTruthy();
    });
});
