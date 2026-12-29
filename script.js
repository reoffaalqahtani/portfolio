/* ==========================================================================
   SETTINGS: the parts you are most likely to edit
   ========================================================================== */

const EMAIL = 'reoffaalqahtani@gmail.com';

/**
 * Where the contact form sends messages.
 *   ''     → opens the visitor's own email app with the message filled in.
 *   'https://…' → sends straight from the page. Create a free form at a service such
 *            as Formspree and paste its address, e.g. 'https://formspree.io/f/abcdwxyz'.
 */
const FORM_ENDPOINT = '';

/**
 * PROJECTS: one block per card, shown in this order.
 *   To add one: put its image in assets/projects/ (1200 × 750), copy a block, edit it.
 *   url         live site or repository; opens in a new tab
 *   tags        plain text, or { en, ar } when the word needs translating
 *   badge       optional label on the image, e.g. { en: 'Live Site', ar: 'موقع حي' }
 *   placeholder delete this line once the project is real; it shows the "Placeholder" badge
 */
const PROJECTS = [
  {
    badge: { en: 'Live Site', ar: 'موقع حي' },
    image: 'assets/boursat-al-amal.jpg',
    url: 'https://borst-m.com/',
    title: { en: "Business Exchange (Boursat Al-A'mal)", ar: 'بورصة الأعمال' },
    summary: {
      en: 'A multi-category Arabic platform connecting business services, designed with a clear, responsive RTL interface across desktop and mobile.',
      ar: 'منصة عربية متعددة الأقسام لربط خدمات الأعمال، صُممت واجهتها لتكون واضحة ومتجاوبة مع اتجاه RTL عبر الكمبيوتر والجوال.',
    },
    alt: {
      en: "The Boursat Al-A'mal website on a desktop browser and a phone, with a dark header and cards for each business service",
      ar: 'موقع بورصة الأعمال على متصفح كمبيوتر وعلى جوال، بواجهة علوية داكنة وبطاقات لأقسام خدمات الأعمال',
    },
    tags: ['HTML', 'CSS', 'JavaScript', 'RTL UI', 'Responsive'],
  },
  {
    placeholder: true,
    image: 'assets/projects/project-2.svg',
    url: 'https://github.com/reoffaalqahtani',
    title: { en: 'Database project', ar: 'مشروع قاعدة بيانات' },
    summary: {
      en: 'Replace with one sentence: what data it stores and what people do with it.',
      ar: 'استبدلي هذا النص بجملة واحدة: ما البيانات التي يحفظها، وكيف يستفيد منها الناس.',
    },
    alt: { en: 'Placeholder drawing of three linked data tables', ar: 'رسم مؤقت لثلاثة جداول بيانات مترابطة' },
    tags: [{ en: 'Database', ar: 'قاعدة بيانات' }, 'JavaScript'],
  },
  {
    placeholder: true,
    image: 'assets/projects/project-3.svg',
    url: 'https://github.com/reoffaalqahtani',
    title: { en: 'AI image series', ar: 'سلسلة صور بالذكاء الاصطناعي' },
    summary: {
      en: 'Replace with one sentence: the brief, the visual style and where the images were used.',
      ar: 'استبدلي هذا النص بجملة واحدة: الفكرة المطلوبة، والأسلوب البصري، وأين استُخدمت الصور.',
    },
    alt: { en: 'Placeholder drawing of three framed desert scenes', ar: 'رسم مؤقت لثلاثة مشاهد صحراوية مؤطرة' },
    tags: [{ en: 'AI images', ar: 'صور بالذكاء الاصطناعي' }, { en: 'Prompt engineering', ar: 'هندسة الأوامر' }],
  },
  {
    placeholder: true,
    image: 'assets/projects/project-4.svg',
    url: 'https://github.com/reoffaalqahtani',
    title: { en: 'AI video', ar: 'فيديو بالذكاء الاصطناعي' },
    summary: {
      en: 'Replace with one sentence: what the video shows, how long it is and who it was made for.',
      ar: 'استبدلي هذا النص بجملة واحدة: ماذا يعرض الفيديو، وكم مدته، ولمن صُنع.',
    },
    alt: { en: 'Placeholder drawing of a video frame above an editing timeline', ar: 'رسم مؤقت للقطة فيديو فوق شريط تحرير زمني' },
    tags: [{ en: 'AI video', ar: 'فيديو بالذكاء الاصطناعي' }, { en: 'Editing', ar: 'مونتاج' }],
  },
];

/** Text that script.js writes itself. Everything else is translated in index.html. */
const TEXT = {
  placeholder: { en: 'Placeholder', ar: 'نموذج مؤقت' },
  newTab: { en: '(opens in a new tab)', ar: '(يفتح في تبويب جديد)' },
  name: { en: 'Enter your name.', ar: 'اكتب اسمك.' },
  emailEmpty: { en: 'Enter your email so I can reply.', ar: 'اكتب بريدك الإلكتروني لأتمكن من الرد.' },
  emailWrong: { en: 'Check the address. It should look like name@example.com.', ar: 'راجع العنوان، يُكتب بهذا الشكل: name@example.com' },
  message: { en: 'Write a message of at least 10 characters.', ar: 'اكتب رسالة من 10 أحرف على الأقل.' },
  sending: { en: 'Sending…', ar: 'جارٍ الإرسال…' },
  sent: { en: 'Message sent. I’ll reply to your email.', ar: 'وصلت رسالتك، وسأرد على بريدك الإلكتروني.' },
  failed: {
    en: `The message wasn’t sent. Try again, or copy it and email ${EMAIL}.`,
    ar: `لم تُرسل الرسالة. حاول مرة أخرى، أو انسخها وأرسلها إلى ${EMAIL}`,
  },
  draft: {
    en: `Not sent yet: press Send in your email app to finish. If no app opened, copy the message and email it to ${EMAIL}.`,
    ar: `لم تُرسل بعد: اضغط «إرسال» في تطبيق البريد لإتمامها. إن لم يُفتح التطبيق، فانسخ الرسالة وأرسلها إلى ${EMAIL}`,
  },
  copied: { en: `Copied. Paste it into an email to ${EMAIL}.`, ar: `نُسخت. ألصقها في رسالة إلى ${EMAIL}` },
  copyFailed: { en: `Couldn’t copy. Select the text above and email it to ${EMAIL}.`, ar: `تعذّر النسخ. حدّد النص أعلاه وأرسله إلى ${EMAIL}` },
};

/* ==========================================================================
   Helpers
   ========================================================================== */
const root = document.documentElement;
const $ = (id) => document.getElementById(id);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

/** The current language's version of a value; plain strings pass through. */
const t = (value) => (typeof value === 'string' ? value : value[root.lang]);

/** Makes text safe to place inside HTML. */
const esc = (text) => text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Storage can be blocked by privacy settings; the site works without it. */
const store = {
  get(area, key) { try { return window[area].getItem(key); } catch { return null; } },
  set(area, key, value) { try { window[area].setItem(key, value); } catch { /* not saved */ } },
};

/* ==========================================================================
   Project cards
   ========================================================================== */
const badgeOf = (project) => (project.placeholder ? TEXT.placeholder : project.badge);

function renderProjects() {
  $('cards').innerHTML = PROJECTS.map((p) => `
    <li class="card-slot"><div class="card">
      <div class="card-media">
        <img src="${esc(p.image)}" alt="${esc(t(p.alt))}" width="1200" height="750" loading="lazy" decoding="async">
      </div>
      <div class="card-body">
        <h3><a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(t(p.title))}
          <span class="sr-only">${t(TEXT.newTab)}</span></a></h3>
        <p>${esc(t(p.summary))}</p>
        <ul class="tags" role="list">${p.tags.map((tag) => `<li>${esc(t(tag))}</li>`).join('')}</ul>
      </div>
      ${badgeOf(p) ? `<span class="badge">${esc(t(badgeOf(p)))}</span>` : ''}
      <span class="spotlight" aria-hidden="true"></span>
    </div></li>`).join('');
}

/* ==========================================================================
   Language: English lives in the tags, Arabic in their data-ar attributes
   ========================================================================== */
const translated = [...document.querySelectorAll('[data-ar]')]
  .map((el) => ({ el, en: el.textContent, ar: el.dataset.ar }));
const translatedAttributes = ['aria-label', 'content'].flatMap((name) =>
  [...document.querySelectorAll(`[data-ar-${name}]`)]
    .map((el) => ({ el, name, en: el.getAttribute(name), ar: el.getAttribute(`data-ar-${name}`) })));

function applyLanguage(lang) {
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  translated.forEach((item) => { item.el.textContent = item[lang]; });
  translatedAttributes.forEach((item) => item.el.setAttribute(item.name, item[lang]));

  const other = lang === 'ar' ? 'en' : 'ar';
  $('lang-toggle').lang = other;
  $('lang-toggle').textContent = other === 'ar' ? 'العربية' : 'English';

  // The hero wordmark shows the name in the other script
  const mark = $('wordmark');
  mark.lang = other;
  mark.dir = other === 'ar' ? 'rtl' : 'ltr';
  mark.textContent = other === 'ar' ? 'ريوف' : 'Reof';

  releaseCard();
  renderProjects();
  refreshFormText();
  measureWordmark();
}

$('lang-toggle').addEventListener('click', () => {
  const next = root.lang === 'ar' ? 'en' : 'ar';
  store.set('localStorage', 'lang', next);
  // Cross-fades the whole page where the browser supports it; otherwise switches at once
  if (document.startViewTransition && !reduceMotion.matches) {
    document.startViewTransition(() => applyLanguage(next));
  } else {
    applyLanguage(next);
  }
});

/* ==========================================================================
   Hero: real measurements for the inspected wordmark
   ========================================================================== */
function measureWordmark() {
  const mark = $('wordmark');
  const style = getComputedStyle(mark);
  $('i-lang').textContent = mark.lang;
  $('i-dir').textContent = style.direction;
  $('i-font').textContent = style.fontFamily.split(',')[0].replace(/"/g, '');
  $('i-fs').textContent = `${Math.round(parseFloat(style.fontSize))}px`;
  $('i-size').textContent = `${mark.offsetWidth} × ${mark.offsetHeight}`;
}

/* ==========================================================================
   Signature animation: project cards
   A light follows the cursor and the card tilts towards it. Listeners sit on
   the list, so they keep working when the cards are redrawn in another language.
   ========================================================================== */
const MAX_TILT = 4; // degrees
const cards = $('cards');
let activeSlot = null;
let frame = 0;

function releaseCard() {
  cancelAnimationFrame(frame);
  if (!activeSlot) return;
  activeSlot.classList.remove('tilting');
  activeSlot.querySelector('.card').style.transform = '';
  activeSlot = null;
}

cards.addEventListener('pointermove', (event) => {
  // Touch has no hover, so a tilt there would only fight with scrolling
  if (event.pointerType === 'touch' || reduceMotion.matches) return;
  const slot = event.target.closest('.card-slot');
  if (slot !== activeSlot) releaseCard();
  if (!slot) return;
  activeSlot = slot;

  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    const box = slot.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    const rotateY = (x / box.width - 0.5) * 2 * MAX_TILT;
    const rotateX = (0.5 - y / box.height) * 2 * MAX_TILT;
    slot.classList.add('tilting');
    slot.querySelector('.card').style.transform =
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    slot.querySelector('.spotlight').style.transform = `translate3d(${x}px, ${y}px, 0)`;
  });
});
cards.addEventListener('pointerleave', releaseCard);

/** Hides the cards only if they start below the screen, then reveals them once. */
function prepareReveal() {
  if (reduceMotion.matches || cards.getBoundingClientRect().top < innerHeight) return;
  cards.classList.add('waiting');
  new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    cards.classList.remove('waiting');
    observer.disconnect();
  }, { rootMargin: '0px 0px -10% 0px' }).observe(cards);
}

/* ==========================================================================
   Contact form
   ========================================================================== */
const form = $('contact-form');
const fields = ['name', 'email', 'message'].map($);
const checks = {
  name: (v) => (v ? null : 'name'),
  email: (v) => (!v ? 'emailEmpty' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? null : 'emailWrong'),
  message: (v) => (v.length >= 10 ? null : 'message'),
};
const errors = {};      // field id → key in TEXT, or null
let statusKey = null;   // key in TEXT currently shown under the form

form.noValidate = true; // our own messages replace the browser's, in both languages

/** Redraws errors and status; also runs after a language switch. */
function refreshFormText() {
  fields.forEach((field) => {
    const key = errors[field.id];
    $(`${field.id}-error`).textContent = key ? t(TEXT[key]) : '';
    if (key) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  });
  $('form-status').textContent = statusKey ? t(TEXT[statusKey]) : '';
}

function setStatus(key, showCopy = false) {
  statusKey = key;
  $('copy-message').hidden = !showCopy;
  refreshFormText();
}

const validate = (field) => { errors[field.id] = checks[field.id](field.value.trim()); };
const messageText = () => `${$('message').value.trim()}\n\n${$('name').value.trim()}\n${$('email').value.trim()}`;

/** Keeps a half-written message if the page reloads in this tab. */
const saveDraft = () => store.set('sessionStorage', 'draft', JSON.stringify(fields.map((f) => f.value)));

fields.forEach((field) => {
  field.addEventListener('input', () => {
    if (errors[field.id]) { validate(field); refreshFormText(); }
    saveDraft();
  });
  // Check on leaving a field, but don't scold someone for passing through an empty one
  field.addEventListener('blur', () => {
    if (field.value.trim()) { validate(field); refreshFormText(); }
  });
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  fields.forEach(validate);
  setStatus(null);
  const firstWrong = fields.find((field) => errors[field.id]);
  if (firstWrong) { firstWrong.focus(); return; }

  if (!FORM_ENDPOINT) {
    const subject = `${root.lang === 'ar' ? 'رسالة من الموقع' : 'Portfolio message'}: ${$('name').value.trim()}`;
    setStatus('draft', true);
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(messageText().replace(/\n/g, '\r\n'))}`;
    return;
  }

  $('send').disabled = true;
  setStatus('sending');
  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form),
    });
    if (!response.ok) throw new Error(`Form service answered ${response.status}`);
    form.reset();
    saveDraft();
    setStatus('sent');
  } catch (error) {
    console.error(error);
    setStatus('failed', true);
  } finally {
    $('send').disabled = false;
  }
});

$('copy-message').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(messageText());
    setStatus('copied', true);
  } catch {
    setStatus('copyFailed', true);
  }
});

try {
  JSON.parse(store.get('sessionStorage', 'draft') || '[]').forEach((value, i) => { fields[i].value = value; });
} catch { /* unreadable draft: start empty */ }

/* ==========================================================================
   Mobile menu
   ========================================================================== */
const menu = $('menu');
const menuButton = $('menu-button');
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}
menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('click', (event) => { if (!event.target.closest('.site-header')) setMenu(false); });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuButton.focus(); }
});

/* ==========================================================================
   Start
   ========================================================================== */
applyLanguage(root.lang);
$('year').textContent = new Date().getFullYear();
new ResizeObserver(measureWordmark).observe($('wordmark'));
prepareReveal();

// Marks the menu link of the section crossing the middle of the screen
const spy = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting }) => {
    const link = menu.querySelector(`a[href="#${target.id}"]`);
    if (!link) return;
    if (isIntersecting) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}, { rootMargin: '-50% 0px -50% 0px' });
document.querySelectorAll('main > section').forEach((section) => spy.observe(section));
