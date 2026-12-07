import type { ImageMetadata } from 'astro';
import potashnyk from '@/assets/team/iryna-potashnyk.jpg';
import zhuk from '@/assets/team/myhailo-zhuk.jpg';
import lapida from '@/assets/team/tetiana-lapida.jpg';
import yehorova from '@/assets/team/svitlana-yehorova.jpg';
import kolesnichenko from '@/assets/team/volodymyr-kolesnichenko.jpg';
import pavlishak from '@/assets/team/ivan-pavlishak.jpg';
import fedak from '@/assets/team/khrystyna-fedak.jpg';
import nykorovych from '@/assets/team/valentyna-nykorovych.jpg';
import kunytska from '@/assets/team/kateryna-kunytska.jpg';

export type Member = {
  /** Збігається з URL чинного сайту, щоб не втратити позиції в пошуку. */
  slug: string;
  name: string;
  role: string;
  /** Короткий напрям — показується на картці. */
  focus: string;
  experience: number;
  category?: string;
  education?: string;
  specialization?: string[];
  credo?: string;
  photo: ImageMetadata;
  doctor: boolean;
  /** id послуг, з якими пов'язаний лікар (src/data/services.ts). */
  services: string[];
};

export const team: Member[] = [
  {
    slug: 'irynapotashnyk',
    name: 'Ірина Поташник',
    role: 'Директор клініки, лікар-стоматолог',
    focus: 'Лікування та художня реставрація',
    experience: 14,
    education: 'Львівський національний медичний університет ім. Данила Галицького',
    specialization: [
      'Терапевтична стоматологія дорослих і дітей',
      'Ендодонтичне лікування під мікроскопом',
      'Художня реставрація',
      'Пародонтологія',
      'Професійна гігієна',
    ],
    credo: 'Ми зробимо Ваші зуби рівними, а посмішку чарівною!',
    photo: potashnyk,
    doctor: true,
    services: ['terapiya', 'estetyka', 'dytyacha'],
  },
  {
    slug: 'myhajlo_zuk',
    name: 'Михайло Жук',
    role: 'Хірург-імплантолог',
    focus: 'Хірургічна стоматологія, імплантологія',
    experience: 18,
    education: 'Донецький національний медичний університет',
    specialization: ['Хірургія', 'Імплантологія', 'Протезування'],
    photo: zhuk,
    doctor: true,
    services: ['khirurhiya', 'implantatsiya', 'protezuvannya'],
  },
  {
    slug: 'tetjana_lapida',
    name: 'Тетяна Лапіда',
    role: 'Лікар-стоматолог-терапевт',
    focus: 'Терапевтична стоматологія',
    experience: 16,
    category: 'Лікар вищої категорії',
    education: 'Львівський національний медичний університет ім. Данила Галицького',
    specialization: [
      'Терапевтична стоматологія дорослих і дітей',
      'Художня реставрація',
      'Дитяча стоматологія',
      'Професійна гігієна',
    ],
    photo: lapida,
    doctor: true,
    services: ['terapiya', 'dytyacha', 'estetyka'],
  },
  {
    slug: 'svitlana_egorova',
    name: 'Світлана Єгорова',
    role: 'Лікар-стоматолог-терапевт',
    focus: 'Терапевтична стоматологія',
    experience: 10,
    education: 'Львівський національний медичний університет ім. Данила Галицького',
    specialization: [
      'Терапевтична стоматологія дорослих і дітей',
      'Ендодонтичне лікування',
      'Художня реставрація',
      'Дитяча стоматологія',
      'Професійна гігієна',
    ],
    photo: yehorova,
    doctor: true,
    services: ['terapiya', 'dytyacha'],
  },
  {
    slug: 'volodymyr_kolisnichenko',
    name: 'Володимир Колєсніченко',
    role: 'Лікар-стоматолог-терапевт, ортопед',
    focus: 'Терапевтична стоматологія, протезування',
    experience: 13,
    education: 'Полтавський державний медичний університет',
    specialization: ['Ендодонтичне лікування', 'Художня реставрація', 'Протезування'],
    photo: kolesnichenko,
    doctor: true,
    services: ['terapiya', 'protezuvannya'],
  },
  {
    slug: 'ivan_pavlishak',
    name: 'Іван Павлішак',
    role: 'Лікар-стоматолог-ортопед, хірург',
    focus: 'Ортопедія, імплантологія, дизайн посмішки',
    experience: 13,
    education: 'Львівський національний медичний університет ім. Данила Галицького',
    specialization: [
      'Ортопедична стоматологія',
      'Хірургічна стоматологія',
      'Імплантологія',
      'Дизайн нової посмішки',
    ],
    photo: pavlishak,
    doctor: true,
    services: ['protezuvannya', 'estetyka', 'implantatsiya', 'khirurhiya'],
  },
  {
    slug: 'hrystyna_fedak',
    name: 'Христина Федак',
    role: 'Операційна медсестра',
    focus: 'Асистування на хірургічних втручаннях',
    experience: 14,
    photo: fedak,
    doctor: false,
    services: ['khirurhiya', 'implantatsiya'],
  },
  {
    slug: 'valentyna_nykorovych',
    name: 'Валентина Никорович',
    role: 'Медична сестра',
    focus: 'Асистування лікарю',
    experience: 5,
    photo: nykorovych,
    doctor: false,
    services: [],
  },
  {
    slug: 'kateryna_kunytska',
    name: 'Катерина Куницька',
    role: 'Адміністратор',
    focus: 'Запис, консультації, страхові питання',
    experience: 10,
    photo: kunytska,
    doctor: false,
    services: [],
  },
];

export const doctors = team.filter((m) => m.doctor);

export function yearsWord(n: number) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return 'рік';
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'роки';
  return 'років';
}
