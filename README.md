# Стоматологічна клініка ЕКСПЕРТ — новий сайт

Новий сайт для [expertclinic.com.ua](https://expertclinic.com.ua). Весь текст, ціни, лікарі, кейси та фото взято з чинного сайту.
Структуру, дизайн і UX зроблено заново.

**Стек:** [Astro](https://astro.build) (статична генерація) з власною дизайн-системою на CSS. Фото оптимізуються під час збірки
(WebP, адаптивні `srcset`). Шрифт Manrope Variable підтримує кирилицю і роздається з самого сайту. На клієнт іде близько 10 КБ JS.

## Запуск

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # статичний сайт у dist/
npm run preview   # перегляд зібраного сайту
npm run check     # перевірка типів
```

Потрібен Node.js 22.23 або новіший.

## Де змінювати контент

Увесь контент лежить у `src/data/`, верстку для цього чіпати не треба:

| Файл | Що там |
| --- | --- |
| `clinic.ts` | телефон, e-mail, адреси, графік, соцмережі, меню |
| `prices.ts` | прайс-лист (категорії й позиції); `from: true` дає «від …» |
| `services.ts` | 9 послуг: тексти, етапи, FAQ, які ціни й кейси показувати |
| `team.ts` | лікарі й персонал (фото в `src/assets/team/`) |
| `cases.ts` | кейси «до / після» (фото в `src/assets/cases/NN/`, `1.jpg` — обкладинка) |
| `blog.ts` | статті блогу |
| `faq.ts` | FAQ, гарантії, страхові компанії |
| `src/content/oferta.txt` | текст публічного договору-оферти, дослівно |

## Форми запису

Форма запису є у спливаючому вікні (кнопка «Записатися» на будь-якій сторінці), на головній, у «Контактах» і на `/send`.
Куди надсилати заявки, задає змінна оточення `PUBLIC_FORM_ENDPOINT` (див. `.env.example`). Туди йде POST із JSON:

```json
{ "name": "...", "phone": "...", "service": "...", "topic": "...", "location": "...",
  "date": "...", "time": "...", "video": "...", "comment": "...", "page": "...", "message": "текстове резюме" }
```

Підійде Formspree, Getform, вебхук Make/Zapier/n8n (наприклад, із пересиланням у Telegram адміністратору) або власний бекенд.
Якщо змінну не задано, форма відкриває поштовий клієнт із листом на `dentalclinicexpert@gmail.com`. Це лише запасний варіант.
**Перед запуском у продакшн обов’язково налаштуйте endpoint.**

## Адреси сторінок

Адреси чинного сайту збережено, щоб не втратити позиції в Google:
`/price`, `/service`, `/strachova`, `/work`, `/expertkids`, `/blog`, `/contact`, `/send`, `/publichnaia-oferta`
та сторінки лікарів (`/irynapotashnyk`, `/myhajlo_zuk`, …).

Нові сторінки: `/service/<послуга>` (9 детальних сторінок), `/team`, `/blog/<стаття>`.
Для `/expert_en` і `/expert_pl` у `public/_redirects` налаштовано переадресацію на головну
(працює на Netlify та Cloudflare Pages).

## SEO та доступність

- Окремі title і description на кожній сторінці, canonical, Open Graph із зображенням 1200×630.
- Розмітка schema.org: `Dentist` (обидві адреси й графік), `BreadcrumbList`, `FAQPage`, `MedicalProcedure`, `Physician`, `Article`.
- Автоматично генеруються `sitemap-index.xml` і `robots.txt`.
- Перевірка axe-core на всіх типах сторінок: 0 порушень. Сайт працює з клавіатури, поважає `prefers-reduced-motion`, має skip-link.

## Деплой

Підійде будь-який статичний хостинг: Netlify, Vercel, Cloudflare Pages, GitHub Pages або звичайний веб-сервер.
Команда збірки `npm run build`, тека для публікації `dist/`.

### Превʼю на GitHub Pages

Робочий процес `.github/workflows/pages.yml` після кожного пушу в гілку збирає сайт і публікує його на
`https://nevnineug.github.io/expertclinic/`. Один раз потрібно ввімкнути:
**Settings → Pages → Build and deployment → Source: GitHub Actions**.

Превʼю живе в підпапці, тож збірка отримує `SITE_URL` і `BASE_PATH`, а кореневі посилання автоматично
отримують префікс `/expertclinic`. Сторінки превʼю позначені `noindex`, щоб Google не плутав їх з основним доменом.
Звичайна збірка без цих змінних працює для кореня домену `expertclinic.com.ua`.
