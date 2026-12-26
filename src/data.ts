import type { Locale } from './i18n'

export type Localized = Record<Locale, string>
export type Project = {
  slug: string; name: string; localizedName?: Localized; eyebrow: Localized; summary: Localized; role: Localized; status: Localized
  tags: string[]; context: Localized; problem: Localized; approach: Localized; outcome: Localized; number: string
}

// Project names are confirmed; descriptions and all other project-specific claims remain placeholders.
export const projects: Project[] = [
  {
    slug: 'talabacampus', name: 'TalabaCampus', number: '01', tags: ['Product', 'Web'],
    eyebrow: { en: 'EDUCATION · PLATFORM', uz: 'TA’LIM · PLATFORMА' },
    summary: { en: 'A project exploring digital experiences for students.', uz: 'Talabalar uchun raqamli tajribalarni o‘rganuvchi loyiha.' },
    role: { en: 'Founder / Developer — to be confirmed', uz: 'Asoschi / dasturchi — aniqlashtiriladi' },
    status: { en: 'Details needed', uz: 'Tafsilotlar kerak' },
    context: { en: '[Shukrullakh must confirm the project purpose and audience.]', uz: '[Loyiha maqsadi va auditoriyasini Shukrullakh tasdiqlashi kerak.]' },
    problem: { en: '[The problem it solves is to be confirmed.]', uz: '[Qaysi muammoni hal qilishi aniqlashtiriladi.]' },
    approach: { en: '[Add the confirmed contribution, technologies, and approach.]', uz: '[Tasdiqlangan hissa, texnologiyalar va yondashuv kiritiladi.]' },
    outcome: { en: '[Add outcomes or metrics only after they are confirmed.]', uz: '[Natija va ko‘rsatkichlar faqat tasdiqlangandan keyin kiritiladi.]' },
  },
  {
    slug: 'nanogram', name: 'NanoGram', number: '02', tags: ['Product', 'Engineering'],
    eyebrow: { en: 'PRODUCT · EXPERIMENT', uz: 'MAHSULOT · TAJRIBA' },
    summary: { en: 'A digital product and the next steps in its development.', uz: 'Raqamli mahsulot va uning keyingi rivojlanish bosqichlari.' },
    role: { en: 'Role — to be confirmed', uz: 'Roli — aniqlashtiriladi' },
    status: { en: 'Details needed', uz: 'Tafsilotlar kerak' },
    context: { en: '[Confirm what NanoGram is and who it is for.]', uz: '[NanoGram nima ekanini va kim uchun yaratilganini aniqlashtiring.]' },
    problem: { en: '[The user problem is to be confirmed.]', uz: '[Foydalanuvchi muammosi aniqlashtiriladi.]' },
    approach: { en: '[Confirm the approach and technical details.]', uz: '[Yondashuv va texnik tafsilotlar tasdiqlanishi kerak.]' },
    outcome: { en: '[Add a confirmed result or project status.]', uz: '[Tasdiqlangan natija yoki loyiha holati kiritiladi.]' },
  },
  {
    slug: 'telegram-bots', name: 'Telegram bots', localizedName: { en: 'Telegram bots', uz: 'Telegram botlar' }, number: '03', tags: ['Telegram', 'Automation'],
    eyebrow: { en: 'AUTOMATION · TELEGRAM', uz: 'AVTOMATLASHTIRISH · TELEGRAM' },
    summary: { en: 'Hands-on experience building Telegram bots.', uz: 'Telegram botlar yaratish bo‘yicha amaliy tajriba.' },
    role: { en: 'Builder — details needed', uz: 'Yaratuvchi — tafsilotlar kerak' },
    status: { en: 'Details needed', uz: 'Tafsilotlar kerak' },
    context: { en: '[Bot names, audiences, and current status are unknown.]', uz: '[Botlarning nomi, auditoriyasi va ishlash holati noma’lum.]' },
    problem: { en: '[Confirm what each bot is designed to do.]', uz: '[Har bir botning vazifasi aniqlashtiriladi.]' },
    approach: { en: '[Add confirmed technologies and contributions.]', uz: '[Aniq texnologiyalar va hissalar kiritiladi.]' },
    outcome: { en: '[Confirm real usage and outcomes.]', uz: '[Haqiqiy foydalanish va natijalar tasdiqlanadi.]' },
  },
]

export const skills: Array<{ name: Localized; state: Localized; mark: string }> = [
  { mark: '01', name: { en: 'Software engineering', uz: 'Dasturiy injiniring' }, state: { en: 'Studying', uz: 'O‘rganmoqda' } },
  { mark: '02', name: { en: 'Product building', uz: 'Mahsulot yaratish' }, state: { en: 'Exploring', uz: 'Izlanmoqda' } },
  { mark: '03', name: { en: 'Telegram bots', uz: 'Telegram botlar' }, state: { en: 'Building', uz: 'Yaratmoqda' } },
  { mark: '04', name: { en: 'Frontend development', uz: 'Frontend dasturlash' }, state: { en: 'Evolving', uz: 'Rivojlanmoqda' } },
]

export const journey: Array<{ date: Localized; title: Localized; detail: Localized }> = [
  { date: { en: 'NOW', uz: 'HOZIR' }, title: { en: 'Software Engineering · TATU', uz: 'Dasturiy injiniring · TATU' }, detail: { en: 'Studying at Tashkent University of Information Technologies. [Confirm course and program details.]', uz: 'Toshkent axborot texnologiyalari universitetida tahsil oladi. [Kurs va yo‘nalish tafsilotlarini tasdiqlang.]' } },
  { date: { en: 'ONGOING', uz: 'DAVOM ETMOQDA' }, title: { en: 'Building in public', uz: 'Ochiq tarzda yaratish' }, detail: { en: 'Working on TalabaCampus, NanoGram, and Telegram bots — project details are being gathered.', uz: 'TalabaCampus, NanoGram va Telegram botlar ustida ish — loyiha tafsilotlari kiritilmoqda.' } },
]
