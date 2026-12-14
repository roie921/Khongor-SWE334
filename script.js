'use strict';

// Аяллын дараалал, тайлбар, жижиг жишээнүүд.
const stages = [
  {
    title: 'HTML + CSS',
    logo: 'html',
    story: 'HTML, CSS-ийн талаар багахан мэддэг байсан. Энэ шатанд өмнөх мэдлэгээ бататгаж, нэг загварыг олон элементэд хэрхэн хялбархан ашиглахыг сурсан.',
    file: 'index.html',
    code: '<style>\n  .coffee { color: #3685ff; }\n</style>\n<button class="coffee">Кофе</button>'
  },
  {
    title: 'React',
    logo: 'react',
    story: 'React-ийн өмнөх мэдлэгээ гүнзгийрүүлсэн. Ижил бүтэцтэй хэсгийг нэг компонент болгоод, өөр өөр утга дамжуулж ашиглах нь яагаад хэрэгтэйг илүү сайн ойлгосон.',
    file: 'Coffee.jsx',
    code: 'function Coffee({ count }) {\n  return <button>{count} кофе</button>;\n}'
  },
  {
    title: 'SQL ба өгөгдлийн сан',
    logo: 'sql',
    story: 'Өмнө нь өгөгдлийн сангийн талаар багахан ойлголттой байсан. Харин энэ хичээлээр вебээ өгөгдлийн сантай хэрхэн холбож, хэрэгтэй мэдээллээ авч харуулахыг сурсан.',
    file: 'coffee.sql',
    code: 'SELECT name, SUM(cups) AS total\nFROM supporters\nGROUP BY name\nORDER BY total DESC;'
  },
  {
    title: 'JavaScript',
    logo: 'js',
    story: 'JavaScript бол миний хийж буй вебийн тархи юм шиг санагдсан. Хэрэглэгч товч дарахад ямар үйлдэл хийх, дүнг хэрхэн тооцох зэрэг гол логикоо хаана, яаж бичихийг ойлгосон.',
    file: 'script.js',
    code: 'const cups = 2;\nconst total = cups * 5000;\nconsole.log(total);  // 10000'
  },
  {
    title: 'GitHub',
    logo: 'github',
    story: 'GitHub гэж сонсож байсан ч өмнө нь огт ашиглаж үзээгүй. Одоо өөрөө кодоо оруулж, өөрчлөлтөө хадгалж чаддаг болсон нь энэ хичээлээс сурсан хамгийн чухал зүйлсийн нэг.',
    file: 'terminal',
    code: 'git add index.html\ngit commit -m "Кофены хэсэг нэмэв"\ngit push -u origin main'
  },
  {
    title: 'REST API',
    logo: 'api',
    story: 'Миний хийсэн веб сервертэй хэрхэн харилцдагийг энэ шатанд ойлгосон. Жишээ нь, жагсаалт авахдаа GET, шинэ мэдээлэл илгээхдээ POST хүсэлт ашигладаг.',
    file: 'api.js',
    code: 'fetch("/api/supporters")\n  .then(res => res.json())\n  .then(data => console.log(data));'
  }
];

const $ = selector => document.querySelector(selector);
const timeline = $('#timeline');
const template = $('#stage-template');
const svgNS = 'http://www.w3.org/2000/svg';

// Жижиг таних тэмдгүүдийг нэмэлт сан ашиглахгүйгээр зурна.
function technologyIcon(logo) {
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', logo === 'html' ? '0 0 62 36' : '0 0 36 36');
  function shape(tag, attrs) {
    const el = document.createElementNS(svgNS, tag);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    svg.append(el);
    return el;
  }
  if (logo === 'html') {
    ['#ef5026', '#1877d6'].forEach((color, i) => {
      const transform = 'translate(' + i * 30 + ' 1)';
      shape('path', { d: 'M1 0h30l-2.7 30L16 34 3.7 30Z', fill: color, transform });
      shape('path', { d: 'M16 2.7h12l-2.2 25L16 31Z', fill: i ? '#36a5f3' : '#ff702f', transform });
      const html = 'M6.5 6h19l-.4 3.8H10.7l.4 3.8h13.6L23.6 25 16 27.2 8.4 25 8 19.3h3.8l.3 2.8 3.9 1.1 4-1.1.4-4.7H7.6Z';
      const css = 'M6.5 6h19l-.3 3.8-9.1 3.8h8.7L23.6 25 16 27.2 8.4 25 8 19.3h3.8l.3 2.8 3.9 1.1 4-1.1.4-4.7H7.8l-.3-3.8 9-3.8H6.9Z';
      shape('path', { d: i ? css : html, fill: 'white', transform });
    });
  } else if (logo === 'react') {
    for (const angle of [0, 60, 120]) {
      shape('ellipse', { cx: 18, cy: 18, rx: 17, ry: 6.4, stroke: '#61dafb', 'stroke-width': 1.65, fill: 'none', transform: 'rotate(' + angle + ' 18 18)' });
    }
    shape('circle', { cx: 18, cy: 18, r: 3.1, fill: '#61dafb' });
  } else if (logo === 'js') {
    shape('rect', { x: 2, y: 2, height: 32, width: 32, rx: 3, fill: '#f7df1e' });
    shape('text', { x: 10, y: 30, 'font-family': 'Arial, sans-serif', 'font-weight': 800, 'font-size': 18, fill: '#101219' }).textContent = 'JS';
  } else if (logo === 'sql') {
    shape('path', { d: 'M4 8v20c0 7.5 28 7.5 28 0V8Z', fill: '#357cf4' });
    shape('ellipse', { cx: 18, cy: 8, rx: 14, ry: 5.5, fill: '#7fbbff' });
    shape('path', { d: 'M4 15c0 7.5 28 7.5 28 0M4 22c0 7.5 28 7.5 28 0', fill: 'none', stroke: '#121721', 'stroke-width': 2.1 });
  } else if (logo === 'github') {
    shape('path', {fill: '#f5f7fa', d:'M18 1.5A16.5 16.5 0 0 0 12.8 33.65c.83.16 1.12-.36 1.12-.79v-3.1c-4.58.98-5.55-1.93-5.55-1.93-.75-1.9-1.83-2.4-1.83-2.4-1.5-1 .12-1 .12-1 1.65.13 2.52 1.7 2.52 1.7 1.47 2.53 3.86 1.8 4.8 1.37.14-1.06.56-1.8 1.04-2.2-3.66-.42-7.52-1.84-7.52-8.18 0-1.81.65-3.27 1.71-4.44-.17-.42-.74-2.1.17-4.38 0 0 1.4-.44 4.55 1.7a15.6 15.6 0 0 1 8.2 0c3.15-2.14 4.54-1.7 4.54-1.7.91 2.28.34 3.96.17 4.38a6.4 6.4 0 0 1 1.71 4.44c0 6.36-3.87 7.76-7.55 8.16.59.52 1.11 1.53 1.11 3.07v4.51c0 .43.29.95 1.13.79A16.5 16.5 0 0 0 18 1.5Z' });
  } else {
    shape('path', { d: 'M11 3H8q-3 0-3 4v6q0 5-4 5 4 0 4 5v6q0 4 3 4h3M25 3h3q3 0 3 4v6q0 5 4 5-4 0-4 5v6q0 4-3 4h-3', fill: 'none', stroke: '#ab91ff', 'stroke-width': 2.5 });
    for (const cx of [12, 18, 24]) shape('circle', { cx, cy: 18, r: 1.8, fill: '#ab91ff' });
  }
  return svg;
}

// Кодуудыг текст хэлбэрээр оруулж, тус бүрийн түлхүүр үгийг өнгөөр ялгана.
function highlight(container, code) {
  const tokens = /(\/\/[^\n]*|"[^"\n]*"|#[a-f0-9]{6}|\.[a-z]+(?=\s*\{)|\b(?:function|const|return|SELECT|AS|FROM|ORDER BY|GROUP BY|DESC|git)\b|[a-zA-Z]+(?=\()|<\/?[a-z]+|\/?>|\b(?:class|color)\b|\b\d+\b)/g;
  code.split(tokens).forEach((part, index) => {
    if (index % 2 === 0) {
      container.append(part);
      return;
    }
    const token = document.createElement('span');
    if (part.startsWith('//')) token.className = 'comment';
    else if (part.startsWith('"')) token.className = 'string';
    else if (/^[<>/]/.test(part)) token.className = 'tag';
    else if (/^(\d|#|class|color|git)/.test(part)) token.className = 'value';
    else if (/^(function|const|return|[A-Z])/.test(part) && part !== 'Coffee') token.className = 'keyword';
    else token.className = 'fn';
    token.textContent = part;
    container.append(token);
  });
}

let toastTimeout;
async function copyText(button, element, successText, value = element.textContent) {
  let ok = false;
  try {
    await navigator.clipboard.writeText(value);
    ok = true;
  } catch {
    // Файлаар шууд нээсэн үед хөтөч санах ойд хандахыг хориглож болно.
    const range = document.createRange();
    range.selectNodeContents(element);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    if (ok) selection.removeAllRanges();
  }
  const toast = $('#copy-note');
  toast.textContent = ok ? successText : 'Текстийг сонголоо. Хуулах командыг ашиглаарай.';
  if (ok) {
    button.querySelector('use').setAttribute('href', '#i-check');
    button.classList.add('copied');
    setTimeout(() => {
      button.classList.remove('copied');
      button.querySelector('use').setAttribute('href', '#i-copy');
    }, 1800);
  }
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => { toast.textContent = ''; }, 2400);
}

stages.forEach((stage, index) => {
  const item = template.content.cloneNode(true);
  item.querySelector('.number').textContent = String(index + 1).padStart(2, '0');
  item.querySelector('h3').textContent = stage.title;
  item.querySelector('.technology').append(technologyIcon(stage.logo));
  item.querySelector('.lesson p').textContent = stage.story;
  item.querySelector('.filename').textContent = stage.file;
  const code = item.querySelector('code');
  highlight(code, stage.code);
  const copy = item.querySelector('.copy');
  copy.setAttribute('aria-label', stage.title + ' кодыг хуулах');
  copy.title = 'Код хуулах';
  copy.addEventListener('click', () => copyText(copy, code, 'Кодыг хууллаа · ' + stage.file));
  timeline.append(item);
});

const examples = $('#examples');
function displayExamples() {
  timeline.classList.toggle('text-only', !examples.checked);
  updateSection();
}
examples.addEventListener('change', displayExamples);

// Хуудасны цэс
const menu = $('.menu');
const header = $('.site-header');
const navigation = $('#navigation');
const activeLinks = [...document.querySelectorAll('.navigation a, .coffee-link')];
const sections = activeLinks.map(link => $(link.hash));
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Цэс хаах' : 'Цэс нээх');
  navigation.classList.toggle('open', open);
  menu.querySelector('path').setAttribute('d', open ? 'M5 5l14 14M19 5 5 19' : 'M3 6h18M3 12h18M3 18h18');
}
menu.addEventListener('click', event => {
  const open = !navigation.classList.contains('open');
  toggleMenu(open);
  if (open && event.detail === 0) navigation.firstElementChild.focus();
});
document.addEventListener('click', event => {
  if (navigation.classList.contains('open') && !menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) toggleMenu(false);
});
matchMedia('(min-width: 900px)').addEventListener('change', () => toggleMenu(false));
let current = -1;
function updateSection() {
  const offset = header.offsetHeight + Math.min(innerHeight * 0.22, 160);
  let active = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= offset) active = index;
  });
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) active = sections.length - 1;
  if (current === active) return;
  current = active;
  activeLinks.forEach((link, index) => {
    if (index === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateSection, { passive: true });
window.addEventListener('resize', updateSection);
window.addEventListener('pageshow', displayExamples);
displayExamples();

// Шилжүүлгийг банкны апп дээр хийнэ. Самбар зөвхөн хөтөч дээр хадгалагдана.
const iban = $('#iban');
$('#copy-iban').addEventListener('click', event => {
  copyText(event.currentTarget, iban, 'Дансны дугаарыг хууллаа.', iban.textContent.replace(/\s/g, ''));
});
const storageKey = 'khongor.swe334.supporters.v1';
const price = 5000;
const form = $('#support-form');
const donor = $('#donor');
const thanks = $('#thanks');
const nameError = $('#name-error');
const list = $('#supporters');
const validCups = [1, 2, 4];
const money = value => value.toLocaleString('en-US') + '₮';
const selectedCups = () => Number(form.elements.cups.value);

function readSupporters() {
  try {
    const records = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (!Array.isArray(records)) return [];
    return records.filter(item => item && typeof item.name === 'string' && item.name.trim()
      && typeof item.message === 'string' && validCups.includes(item.cups));
  } catch {
    return [];
  }
}

let supporters = readSupporters();

function makeElement(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function showSupporters() {
  const fragment = document.createDocumentFragment();
  let total = 0;
  supporters.forEach(({ name, cups, message }) => {
    const row = document.createElement('li');
    const line = document.createElement('div');
    line.append(makeElement('strong', name), makeElement('span', cups + ' кофе · ' + money(cups * price)));
    row.append(line);
    if (message) row.append(makeElement('p', message));
    fragment.append(row);
    total += cups;
  });
  list.replaceChildren(fragment);
  list.scrollTop = 0;
  $('#empty').hidden = supporters.length !== 0;
  $('#count').textContent = total.toLocaleString('en-US');
  $('#sum').textContent = money(total * price);
}

function updateAmount() {
  $('#amount').textContent = '· ' + money(selectedCups() * price);
}
function clearError() {
  donor.removeAttribute('aria-invalid');
  nameError.textContent = '';
}
donor.addEventListener('input', clearError);
form.addEventListener('input', () => { thanks.textContent = ''; });
form.addEventListener('change', updateAmount);
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = donor.value.trim();
  const message = $('#message').value.trim();
  const cups = selectedCups();
  if (!name) {
    thanks.textContent = '';
    nameError.textContent = 'Нэрээ оруулна уу.';
    donor.setAttribute('aria-invalid', 'true');
    donor.focus();
    return;
  }
  if (!validCups.includes(cups)) return;

  clearError();
  supporters.unshift({ name, message, cups });
  try {
    localStorage.setItem(storageKey, JSON.stringify(supporters));
  } catch {
    $('#storage').textContent = 'Хөтөч хадгалах эрх олгосонгүй. Жагсаалт зөвхөн энэ хуудсыг хаах хүртэл харагдана.';
  }
  showSupporters();
  form.reset();
  updateAmount();
  thanks.textContent = 'Баярлалаа, ' + name + '! Таны ' + cups + ' кофег самбарт нэмлээ.';
});

window.addEventListener('storage', event => {
  if (event.key === storageKey || event.key === null) {
    supporters = readSupporters();
    showSupporters();
  }
});
window.addEventListener('pageshow', updateAmount);
updateAmount();
showSupporters();
