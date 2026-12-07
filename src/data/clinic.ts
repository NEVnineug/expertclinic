// Єдине джерело правди про клініку: контакти, адреси, графік, соцмережі.
// Змінюйте дані тут — вони підтягнуться на всі сторінки, у футер, форми та schema.org.

export const clinic = {
  name: 'ЕКСПЕРТ',
  fullName: 'Стоматологічна клініка ЕКСПЕРТ',
  legalName: 'ТзОВ «Стоматологічна клініка ЕКСПЕРТ»',
  edrpou: '39995096',
  license: 'Ліцензія МОЗ України на медичну практику, наказ №235 від 24.03.2016',
  foundedYear: 2015,
  city: 'Львів',
  tagline: 'Від профілактики до складних тотальних реабілітацій — в одній клініці.',
  description:
    'Стоматологічна клініка ЕКСПЕРТ у Львові: лікування, імплантація, вініри, протезування, ортодонтія, дитяча стоматологія та лікування уві сні. Лікарі з досвідом понад 10 років, дві локації.',
  phone: {
    display: '+38 068 491 19 11',
    href: 'tel:+380684911911',
    raw: '+380684911911',
  },
  email: 'dentalclinicexpert@gmail.com',
  messengers: {
    viber: 'viber://chat?number=%2B380684911911',
    whatsapp: 'https://wa.me/380684911911',
  },
  socials: {
    instagram: 'https://www.instagram.com/expert_dental_clinic/',
    facebook: 'https://www.facebook.com/Expertdentalclinic',
  },
  hours: [
    { days: 'Пн – Пт', time: '09:00 – 21:00' },
    { days: 'Субота', time: '09:00 – 16:00' },
    { days: 'Неділя', time: 'вихідний' },
  ],
  // Для індикатора «Зараз відчинено» (час Києва). 0 = неділя.
  schedule: {
    0: null,
    1: [9, 21],
    2: [9, 21],
    3: [9, 21],
    4: [9, 21],
    5: [9, 21],
    6: [9, 16],
  } as Record<number, [number, number] | null>,
  locations: [
    {
      id: 'center',
      title: 'Клініка на Володимира Великого',
      short: 'Володимира Великого, 10Б',
      address: 'вул. Володимира Великого, 10Б',
      city: 'Львів',
      mapQuery: 'Львів, вулиця Володимира Великого, 10Б',
    },
    {
      id: 'okruzhna',
      title: 'Клініка на Окружній',
      short: 'Окружна, 94а',
      address: 'вул. Окружна, 94а',
      city: 'Львів',
      mapQuery: 'Львів, вулиця Окружна, 94а',
    },
  ],
  // Куди надсилати заявки з форм. Задається змінною оточення PUBLIC_FORM_ENDPOINT
  // (наприклад, Formspree / Make / власний webhook). Якщо порожньо — форма
  // відкриває лист на email клініки з уже заповненими даними.
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT ?? '',
} as const;

export const mapsEmbed = (q: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
export const mapsLink = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const nav = [
  { label: 'Послуги', href: '/service', mega: true },
  { label: 'Ціни', href: '/price' },
  { label: 'Лікарі', href: '/team' },
  { label: 'Наші роботи', href: '/work' },
  { label: 'Дітям', href: '/expertkids' },
  { label: 'Страхування', href: '/strachova' },
  { label: 'Блог', href: '/blog' },
  { label: 'Контакти', href: '/contact' },
] as const;
