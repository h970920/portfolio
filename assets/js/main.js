'use strict';
const grid = document.querySelector('#projectGrid');
const input = document.querySelector('#projectSearch');
const result = document.querySelector('#result');
const filters = [...document.querySelectorAll('[data-filter]')];
let selected = 'all';
function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
}
for (const p of projects) {
    const card = el('article', 'project');
    card.id = p.id;
    card.tabIndex = -1;
    const details = el('details');
    const summary = el('summary');
    summary.append(el('span', 'case-meta', p.id + ' / ' + p.period), el('span', 'case-title', p.title), el('span', 'case-tags', p.tools.slice(0, 3).join(' · ')));
    const body = el('div', 'case-body');
    body.append(el('p', '', p.summary), el('p', 'case-impact', p.impact));
    for (const [label, href] of [['공개 데모 ↗', p.demo], ['소스 코드 ↗', p.code]]) {
        if (!href || !href.startsWith('https://')) continue;
        const a = el('a', 'text-link', label);
        a.href = href;
        body.append(a);
    }
    details.append(summary, body);
    card.append(details);
    grid.append(card);
}
function renderFilter() {
    const terms = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    projects.forEach((p, index) => {
        const text = [p.id, p.title, p.summary, p.impact, ...p.tools].join(' ').toLowerCase();
        const show = (selected === 'all' || p.cat.includes(selected)) && terms.every(t => text.includes(t));
        grid.children[index].hidden = !show;
        if (show) shown++;
    });
    result.textContent = shown ? `사례 ${shown}건` : '조건에 맞는 사례가 없습니다. 다른 검색어나 분류를 선택해 보세요.';
    for (const button of filters) button.setAttribute('aria-pressed', String(button.dataset.filter === selected));
}
function openCase(id) {
    if (!/^CASE-\d+$/.test(id)) return;
    const card = document.getElementById(id);
    if (!card) return;
    selected = 'all'; input.value = ''; renderFilter();
    card.querySelector('details').open = true;
    card.focus({preventScroll:true});
    card.scrollIntoView({block:'start'});
}
for (const button of filters) button.addEventListener('click', () => { selected = button.dataset.filter; renderFilter(); });
input.addEventListener('input', renderFilter);
window.addEventListener('hashchange', () => openCase(window.location.hash.slice(1)));
document.querySelectorAll('[data-case]').forEach(a => a.addEventListener('click', () => openCase(a.dataset.case)));
renderFilter();
openCase(window.location.hash.slice(1));
