const themes = [
    ['dark', 'Ciemny'],
    ['light', 'Jasny'],
];
const frame = (t, n, inner) => `<div class="theme" data-theme="${t}"><div class="theme-name">${n}</div>${inner}</div>`;

const appHtml = document.getElementById('tpl-app').innerHTML;
const saved = JSON.parse(localStorage.getItem('specimen') || '{}');
document.getElementById('live').innerHTML = frame(saved.theme || 'dark', '', appHtml);
const ovHtml = document.getElementById('tpl-overlays').innerHTML;
document.getElementById('overlays').innerHTML = themes.map(([t, n]) => frame(t, n, ovHtml)).join('');

const states = [
    ['', 'Spoczynek'],
    ['is-hover', 'Hover'],
    ['is-focus', 'Focus'],
    ['is-active', 'Active'],
    ['dis', 'Wyłączony'],
];
const d = (s) => (s === 'dis' ? 'disabled' : '');
const field = (s, cls, val) =>
    s === 'is-active'
        ? '<span class="na">-</span>'
        : `<div class="field ${cls} ${s === 'is-focus' ? s : ''} ${s === 'dis' ? 'is-disabled' : ''}"><span class="field-box line"><input class="field-input ${s === 'is-hover' ? s : ''}" ${val} tabindex="-1"></span></div>`;
const vc = (s, kind, label) =>
    `<label class="vc ${kind} ${s === 'dis' ? 'is-disabled' : s}"><input type="checkbox" checked tabindex="-1" /><span class="ind-box">${kind ? '' : '<span class="ms">check</span>'}</span>${label}</label>`;
const rows = [
    ['Główna akcja', (s) => `<button class="btn ia ${s}" data-variant="accent" tabindex="-1" ${d(s)}>Generuj</button>`],
    ['Z ramką', (s) => `<button class="btn ia ${s}" tabindex="-1" ${d(s)}>Zapisz</button>`],
    ['Bez ramki', (s) => `<button class="flat ia ${s}" tabindex="-1" ${d(s)}>Anuluj</button>`],
    ['Ikona', (s) => `<button class="flat icon ia ${s}" tabindex="-1" ${d(s)}><span class="ms">crop</span></button>`],
    ['Danger', (s) => `<button class="btn ia ${s}" data-variant="danger" tabindex="-1" ${d(s)}>Usuń</button>`],
    [
        'Element menu',
        (s) =>
            `<div class="mini group v"><button class="item ia ${s}" tabindex="-1" ${d(s)}><span class="ms">content_copy</span>Duplikuj sektor</button></div>`,
    ],
    [
        'Danger w menu',
        (s) =>
            `<div class="mini group v"><button class="item ia danger ${s}" tabindex="-1" ${d(s)}><span class="ms">delete</span>Usuń sektor</button></div>`,
    ],
    ['Pole', (s) => field(s, '', 'placeholder="Nazwa"')],
    ['Pole z błędem', (s) => field(s, 'invalid', 'value="-4"')],
    ['Checkbox', (s) => vc(s, '', 'Siatka')],
    ['Radio', (s) => vc(s, 'radio', 'Szybko')],
    ['Przełącznik', (s) => vc(s, 'switch', 'Tryb')],
    [
        'Suwak',
        (s) =>
            `<div class="slider ${s === 'dis' ? 'is-disabled' : s}" style="width: 150px"><input type="range" value="60" style="--p: 60%" tabindex="-1" ${d(s)} /></div>`,
    ],
    ['Element grupy', (s) => `<div class="mini group h"><button class="item ia ${s}" tabindex="-1" ${d(s)}>Galeria</button></div>`],
    [
        'Element bieżący',
        (s) =>
            `<div class="mini group h" data-group><button class="item ia ${s}" aria-current="page" tabindex="-1" ${d(s)}>Edytor</button><span class="group-ind"></span></div>`,
    ],
];
document.getElementById('matrix').innerHTML = themes
    .map(([t, n]) =>
        frame(
            t,
            n,
            `<table class="matrix"><tr><th></th>${states.map(([, sn]) => `<th>${sn}</th>`).join('')}</tr>${rows
                .map(([rn, f]) => `<tr><td class="rn">${rn}</td>${states.map(([s]) => `<td>${f(s)}</td>`).join('')}</tr>`)
                .join('')}</table>`,
        ),
    )
    .join('');

/* extraordinary arc: a smooth tail is many short segments, each a little dimmer than the one ahead */
const arcSegments = 32;
const arcRects = Array.from({ length: arcSegments }, (_, i) => {
    const opacity = Math.pow(1 - i / arcSegments, 2.2).toFixed(3);
    const k = Math.max(0, 1 - i / 6).toFixed(2);
    return `<rect pathLength="100" style="--seg: 1; --end: ${i + 1}; --k: ${k}; opacity: ${opacity}" />`;
}).join('');
document.querySelectorAll('.spec-light').forEach((svg) => (svg.innerHTML = arcRects));

/* the indicator slides only when the user switches items; layout changes (first render, fonts, resize) snap it */
function placeIndicator(group, slide = false) {
    const cur = group.querySelector(':scope > [aria-current], :scope > [aria-selected="true"]');
    const ind = group.querySelector(':scope > .group-ind');
    if (!cur || !ind || !group.classList.contains('h')) return;
    const inset = 6;
    if (!slide) ind.style.transition = 'none';
    ind.style.left = cur.offsetLeft + inset + 'px';
    ind.style.width = cur.offsetWidth - 2 * inset + 'px';
    if (!slide) {
        ind.offsetWidth;
        ind.style.transition = '';
    }
}
const groups = () => document.querySelectorAll('[data-group]');
groups().forEach((group) => {
    group.addEventListener('click', (e) => {
        const it = e.target.closest('.item');
        if (!it || it.parentElement !== group || it.getAttribute('aria-disabled') === 'true' || it.closest('.matrix')) return;
        const attr = group.querySelector(':scope > [aria-selected]') ? 'aria-selected' : 'aria-current';
        group.querySelectorAll(':scope > .item').forEach((x) => x.removeAttribute(attr));
        it.setAttribute(attr, attr === 'aria-selected' ? 'true' : 'page');
        placeIndicator(group, true);
    });
});
const placeAll = () => groups().forEach((group) => placeIndicator(group));
document.fonts.ready.then(placeAll);
window.addEventListener('resize', placeAll);
placeAll();

document.querySelectorAll('.trigger').forEach((t) => {
    const menu = t.closest('.canvas').querySelector('.menu');
    t.addEventListener('click', () => {
        const open = t.getAttribute('aria-expanded') !== 'true';
        t.setAttribute('aria-expanded', open);
        menu.toggleAttribute('data-open', open);
    });
});
document
    .querySelectorAll('.list-head')
    .forEach((h) => h.addEventListener('click', () => h.setAttribute('aria-expanded', h.getAttribute('aria-expanded') !== 'true')));
document.querySelectorAll('.slider input').forEach((r) => {
    const sync = () => {
        r.style.setProperty('--p', r.value + '%');
        const value = r.closest('.slider').querySelector('b');
        if (value) value.textContent = r.value;
    };
    r.addEventListener('input', sync);
    sync();
});

function save(key, value) {
    saved[key] = value;
    localStorage.setItem('specimen', JSON.stringify(saved));
}
document.querySelector('#live [aria-label="Motyw"]').addEventListener('click', () => {
    const live = document.querySelector('#live .theme');
    live.dataset.theme = live.dataset.theme === 'dark' ? 'light' : 'dark';
    save('theme', live.dataset.theme);
});
