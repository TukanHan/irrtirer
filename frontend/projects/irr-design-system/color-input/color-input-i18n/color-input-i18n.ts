import { createIdsI18n } from 'irr-design-system/internal';

/** Own texts of the color input; override them with `provideIdsI18n`. */
export const IDS_COLOR_INPUT_I18N = createIdsI18n({
    en: { chooseColor: 'Choose color', saturation: 'Saturation', brightness: 'Brightness', hue: 'Hue', hexCode: 'Hex code' },
    pl: { chooseColor: 'Wybierz kolor', saturation: 'Nasycenie', brightness: 'Jasność', hue: 'Odcień', hexCode: 'Kod hex' },
});
