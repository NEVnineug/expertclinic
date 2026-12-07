import { clinic } from '@/data/clinic';

const root = document.documentElement;

/* ---------- header shadow on scroll ---------- */
const onScroll = () => root.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- mobile drawer ---------- */
const burger = document.querySelector<HTMLButtonElement>('[data-burger]');
const drawer = document.querySelector<HTMLElement>('[data-drawer]');
function setDrawer(open: boolean) {
  if (!burger || !drawer) return;
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
  drawer.hidden = !open;
  document.body.style.overflow = open ? 'hidden' : '';
}
burger?.addEventListener('click', () => setDrawer(burger.getAttribute('aria-expanded') !== 'true'));
drawer?.addEventListener('click', (e) => {
  if (e.target === drawer) setDrawer(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && burger?.getAttribute('aria-expanded') === 'true') {
    setDrawer(false);
    burger.focus();
  }
});
window.matchMedia('(min-width: 1101px)').addEventListener('change', (m) => m.matches && setDrawer(false));

/* ---------- booking dialog ---------- */
const dialog = document.querySelector<HTMLDialogElement>('[data-booking-dialog]');
function openBooking(topic?: string, loc?: string) {
  if (!dialog) return;
  setDrawer(false);
  const form = dialog.querySelector<HTMLFormElement>('[data-booking-form]');
  if (form) {
    resetForm(form);
    applyTopic(form, topic);
    if (loc) {
      const r = form.querySelector<HTMLInputElement>(`input[name="location"][value="${CSS.escape(loc)}"]`);
      if (r) r.checked = true;
    }
  }
  dialog.showModal();
  document.body.style.overflow = 'hidden';
  // Фокус на першому полі, але без автозуму на iOS для клавіатури — це нормально.
  setTimeout(() => dialog.querySelector<HTMLInputElement>('input[name="name"]')?.focus(), 60);
}
dialog?.addEventListener('close', () => (document.body.style.overflow = ''));
dialog?.addEventListener('click', (e) => {
  if (e.target === dialog) dialog.close();
});
dialog?.querySelector('[data-dialog-close]')?.addEventListener('click', () => dialog.close());

document.addEventListener('click', (e) => {
  const trigger = (e.target as HTMLElement).closest<HTMLElement>('[data-book]');
  if (!trigger) return;
  e.preventDefault();
  openBooking(trigger.dataset.book || undefined, trigger.dataset.bookLocation);
});

function applyTopic(form: HTMLFormElement, topic?: string) {
  const note = form.querySelector<HTMLElement>('[data-topic-note]');
  const input = form.querySelector<HTMLInputElement>('[data-topic-input]');
  const text = form.querySelector<HTMLElement>('[data-topic-text]');
  const radios = [...form.querySelectorAll<HTMLInputElement>('input[name="service"]')];
  const match = topic && radios.find((r) => r.value.toLowerCase() === topic.toLowerCase());
  if (match) {
    match.checked = true;
    if (note) note.hidden = true;
    if (input) input.value = '';
    return;
  }
  if (note && input && text) {
    note.hidden = !topic;
    input.value = topic ?? '';
    text.textContent = topic ?? '';
  }
}

/* ---------- forms ---------- */
const phoneRe = /^\+?3?8?0\d{9}$/;
function normalizePhone(v: string) {
  return v.replace(/[^\d+]/g, '');
}
function formatPhone(v: string) {
  let d = v.replace(/\D/g, '');
  if (d.startsWith('380')) d = d.slice(2);
  else if (d.startsWith('80')) d = d.slice(1);
  else if (d.startsWith('38')) d = d.slice(2);
  d = d.slice(0, 10);
  if (!d) return '';
  const p = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 8), d.slice(8, 10)].filter(Boolean);
  return '+38 ' + p.join(' ');
}

document.querySelectorAll<HTMLInputElement>('[data-phone]').forEach((inp) => {
  inp.addEventListener('focus', () => {
    if (!inp.value) inp.value = '+38 0';
  });
  inp.addEventListener('blur', () => {
    if (inp.value.replace(/\D/g, '').length <= 3) inp.value = '';
  });
  inp.addEventListener('input', (e) => {
    const ev = e as InputEvent;
    if (ev.inputType?.startsWith('delete')) return;
    inp.value = formatPhone(inp.value);
  });
});

const today = new Date();
const iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
document.querySelectorAll<HTMLInputElement>('[data-date-min]').forEach((i) => (i.min = iso));

function setError(input: HTMLInputElement, show: boolean) {
  input.setAttribute('aria-invalid', String(show));
  const err = input.parentElement?.querySelector<HTMLElement>('.field-error');
  if (err) {
    err.hidden = !show;
    if (!err.id) err.id = `${input.id}-err`;
    if (show) input.setAttribute('aria-describedby', err.id);
    else input.removeAttribute('aria-describedby');
  }
}

function validate(form: HTMLFormElement) {
  const name = form.elements.namedItem('name') as HTMLInputElement;
  const phone = form.elements.namedItem('phone') as HTMLInputElement;
  const consent = form.elements.namedItem('consent') as HTMLInputElement;
  const okName = name.value.trim().length >= 2;
  const okPhone = phoneRe.test(normalizePhone(phone.value));
  setError(name, !okName);
  setError(phone, !okPhone);
  if (!okName) name.focus();
  else if (!okPhone) phone.focus();
  else if (!consent.checked) {
    consent.focus();
    return false;
  }
  return okName && okPhone;
}

function resetForm(form: HTMLFormElement) {
  form.reset();
  form.dataset.state = '';
  form.querySelector<HTMLElement>('[data-success]')!.hidden = true;
  form.querySelectorAll<HTMLInputElement>('[aria-invalid]').forEach((i) => setError(i, false));
}

function summary(data: Record<string, string>) {
  const rows: [string, string | undefined][] = [
    ['Ім’я', data.name],
    ['Телефон', data.phone],
    ['Послуга', data.topic || data.service],
    ['Клініка', data.location],
    ['Дата', data.date],
    ['Час', data.time],
    ['Під час лікування увімкнути', data.video],
    ['Коментар', data.comment],
    ['Сторінка', location.pathname],
  ];
  return rows
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n');
}

document.querySelectorAll<HTMLFormElement>('[data-booking-form]').forEach((form) => {
  form.querySelectorAll<HTMLInputElement>('input[required]').forEach((i) =>
    i.addEventListener('input', () => i.getAttribute('aria-invalid') === 'true' && setError(i, false)),
  );

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validate(form)) return;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const success = form.querySelector<HTMLElement>('[data-success]')!;
    const endpoint = form.dataset.endpoint;
    form.dataset.state = 'loading';

    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...data, page: location.href, message: summary(data) }),
        });
        if (!res.ok) throw new Error(String(res.status));
      } else {
        // Резервний варіант без бекенду: лист на пошту клініки з усіма даними.
        const subject = `Запис на візит — ${data.name}`;
        window.location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary(data))}`;
      }
      success.hidden = false;
      success.focus();
      (window as any).dataLayer?.push({ event: 'booking_submit', service: data.topic || data.service });
    } catch {
      alert(`Не вдалося надіслати заявку. Будь ласка, зателефонуйте нам: ${clinic.phone.display}`);
    } finally {
      form.dataset.state = '';
    }
  });
});

/* ---------- open / closed status (Kyiv time) ---------- */
function kyivNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Kyiv',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return { day: days.indexOf(get('weekday')), hour: Number(get('hour')) % 24, minute: Number(get('minute')) };
}
function openStatus() {
  const { day, hour, minute } = kyivNow();
  const now = hour + minute / 60;
  const today = clinic.schedule[day];
  if (today && now >= today[0] && now < today[1]) {
    return { open: true, text: `Зараз відчинено · до ${today[1]}:00` };
  }
  for (let i = 0; i < 7; i++) {
    const d = (day + i) % 7;
    const s = clinic.schedule[d];
    if (!s) continue;
    if (i === 0 && now < s[0]) return { open: false, text: `Зачинено · відчинимося сьогодні о ${s[0]}:00` };
    if (i === 1) return { open: false, text: `Зачинено · відчинимося завтра о ${s[0]}:00` };
    if (i > 1) {
      const names = ['неділю', 'понеділок', 'вівторок', 'середу', 'четвер', 'пʼятницю', 'суботу'];
      return { open: false, text: `Зачинено · відчинимося в ${names[d]} о ${s[0]}:00` };
    }
  }
  return { open: false, text: '' };
}
const st = openStatus();
document.querySelectorAll<HTMLElement>('[data-open-status]').forEach((el) => {
  el.classList.add(st.open ? 'status-open' : 'status-closed');
  const t = el.querySelector('[data-open-text]');
  if (t && st.text) t.textContent = st.text;
});

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      }
    }),
  { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
);
document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));

/* ---------- hide mobile bar over footer ---------- */
const footer = document.querySelector('footer');
if (footer) {
  new IntersectionObserver(([en]) => root.classList.toggle('mbar-hidden', en.isIntersecting), {
    threshold: 0.05,
  }).observe(footer);
}
