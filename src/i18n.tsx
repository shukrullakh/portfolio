import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Locale = 'en' | 'uz'
type Dictionary = Record<string, string>

const messages: Record<Locale, Dictionary> = {
  en: {
    navProjects: 'Projects', navAbout: 'About', navContact: 'Contact', languageLabel: 'Choose language', light: 'LIGHT', dark: 'DARK', lightAria: 'Switch to light theme', darkAria: 'Switch to dark theme', metaDescription: 'Shukrullakh Nuriddinov — Software Engineer and product builder in Tashkent, Uzbekistan.', tagProduct: 'Product', tagWeb: 'Web', tagEngineering: 'Engineering', tagTelegram: 'Telegram', tagAutomation: 'Automation',
    heroEyebrow: 'SOFTWARE ENGINEER · TASHKENT, UZ', heroLine1: 'Building', heroLine2: 'what’s next.', heroIntro: 'I’m Shukrullakh — a TATU student and digital product builder. I turn ideas into useful, carefully crafted experiences.', selectedWork: 'Selected work', portraitAria: 'Placeholder for Shukrullakh’s portrait', portrait: 'PORTRAIT', imagePlaceholder: '[ IMAGE PLACEHOLDER ]', intro: '01 — INTRODUCTION', scroll: 'SCROLL TO EXPLORE ↓', placeTashkent: 'TASHKENT',
    selected: 'SELECTED WORK · 2024—26', ideas1: 'Ideas into', ideas2: 'real things.', allProjects: 'All projects', aboutEyebrow: 'A LITTLE ABOUT ME', about1: 'Curiosity,', about2: 'made useful.', aboutLead: 'I see technology not just as code, but as a way to make people’s lives easier.', aboutBody: 'I study Software Engineering at TATU. I build products independently, test new ideas, and learn as I go. [Add a personal story and confirmed biographical details.]', meet: 'Let’s connect', skillsEyebrow: 'ALWAYS IN PROGRESS', skills1: 'Learning by', skills2: 'building.', skillsNote: 'Skills are always evolving. This section shows current focus and practice rather than unsupported proficiency ratings.',
    journeyEyebrow: 'THE JOURNEY SO FAR', journey1: 'In the', journey2: 'making.', journeyNote: 'Small steps, a clear direction.', achievementsPlaceholder: '[Add verified achievements and milestones.]', contactEyebrow: 'HAVE A GOOD IDEA?', contact1: 'Let’s make', contact2: 'it matter.', contactIntro: 'Let’s talk about an interesting project or collaboration.', contactAction: 'Get in touch', contactPlaceholder: 'Email and social links: [TO BE PROVIDED BY THE USER]', footer: 'DESIGNED TO KEEP EVOLVING · 2026', backTop: 'Back to top ↑',
    pageTitle1: 'Things in', pageTitle2: 'progress.', pageIntro: 'Products, experiments, and ideas in the making.', backProjects: '← All projects', caseStudy: 'CASE STUDY', role: 'ROLE', tools: 'TOOLS', period: 'PERIOD', periodUnknown: '[To be confirmed]', context: 'Context', challenge: 'The challenge', approach: 'Approach', outcome: 'Outcome', nextProject: 'NEXT PROJECT', notFound: '404 · PAGE NOT FOUND', lost1: 'Lost in', lost2: 'the margins.', home: 'Back to home', skip: 'Skip to content',
  },
  uz: {
    navProjects: 'Loyihalar', navAbout: 'Men haqimda', navContact: 'Aloqa', languageLabel: 'Tilni tanlang', light: 'YORUG‘', dark: 'TUNGI', lightAria: 'Yorug‘ rejimga o‘tish', darkAria: 'Tungi rejimga o‘tish', metaDescription: 'Shukrullakh Nuriddinov — Toshkentdagi Software Engineer va raqamli mahsulotlar yaratuvchisi.', tagProduct: 'Mahsulot', tagWeb: 'Veb', tagEngineering: 'Dasturlash', tagTelegram: 'Telegram', tagAutomation: 'Avtomatlashtirish',
    heroEyebrow: 'DASTURCHI MUHANDIS · TOSHKENT, UZ', heroLine1: 'Kelajakni', heroLine2: 'yarataman.', heroIntro: 'Men Shukrullakh — TATU talabasi va raqamli mahsulotlar yaratuvchisiman. G‘oyalarni foydali, puxta ishlangan tajribaga aylantiraman.', selectedWork: 'Tanlangan ishlar', portraitAria: 'Shukrullakh portreti uchun rasm joyi', portrait: 'PORTRET', imagePlaceholder: '[ RASM JOYI ]', intro: '01 — TANISHUV', scroll: 'KO‘RISH UCHUN PASTGA ↓', placeTashkent: 'TOSHKENT',
    selected: 'TANLANGAN ISHLAR · 2024—26', ideas1: 'G‘oyadan', ideas2: 'natijagacha.', allProjects: 'Barcha loyihalar', aboutEyebrow: 'MEN HAQIMDA QISQACHA', about1: 'Qiziqishlarni', about2: 'foydaga aylantirib.', aboutLead: 'Texnologiyani faqat kod sifatida emas, odamlar hayotini yengillashtiradigan vosita sifatida ko‘raman.', aboutBody: 'TATUda dasturiy injiniring yo‘nalishida o‘qiyman. Mustaqil ravishda mahsulotlar quraman, yangi g‘oyalarni sinayman va jarayon davomida o‘rganaman. [Shaxsiy hikoya va tasdiqlangan biografik tafsilotlar bilan to‘ldiriladi.]', meet: 'Tanishib olaylik', skillsEyebrow: 'DOIMIY RIVOJLANISH', skills1: 'Qurib', skills2: 'o‘rganaman.', skillsNote: 'Ko‘nikmalar doim rivojlanib boradi. Bu yerda tasdiqlanmagan darajalar o‘rniga hozirgi e’tibor va amaliyot ko‘rsatiladi.',
    journeyEyebrow: 'BUGUNGACHA BO‘LGAN YO‘L', journey1: 'Jarayon', journey2: 'davom etmoqda.', journeyNote: 'Kichik qadamlar, aniq yo‘nalish.', achievementsPlaceholder: '[Tasdiqlangan yutuqlar va muhim sanalar qo‘shiladi.]', contactEyebrow: 'YAXSHI G‘OYANGIZ BORMI?', contact1: 'Keling, uni', contact2: 'ahamiyatli qilamiz.', contactIntro: 'Qiziqarli loyiha yoki hamkorlik haqida gaplashamiz.', contactAction: 'Aloqaga chiqish', contactPlaceholder: 'Email va ijtimoiy tarmoq havolalari: [FOYDALANUVCHI TAQDIM ETADI]', footer: 'DOIM RIVOJLANIB BORADI · 2026', backTop: 'Yuqoriga ↑',
    pageTitle1: 'Jarayondagi', pageTitle2: 'loyihalar.', pageIntro: 'Mahsulotlar, tajribalar va qurilayotgan g‘oyalar.', backProjects: '← Barcha loyihalar', caseStudy: 'LOYIHA TAHLILI', role: 'ROL', tools: 'VOSITALAR', period: 'DAVR', periodUnknown: '[Aniqlashtiriladi]', context: 'Kontekst', challenge: 'Muammo', approach: 'Yondashuv', outcome: 'Natija', nextProject: 'KEYINGI LOYIHA', notFound: '404 · SAHIFA TOPILMADI', lost1: 'Yo‘ldan', lost2: 'adashdingiz.', home: 'Bosh sahifaga qaytish', skip: 'Asosiy kontentga o‘tish',
  },

}

type I18nContextValue = { locale: Locale; setLocale: (locale: Locale) => void; t: (key: string) => string }
const I18nContext = createContext<I18nContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(() => {
    const stored = localStorage.getItem('locale')
    return stored === 'en' || stored === 'uz' ? stored : 'uz'
  })
  useEffect(() => { document.documentElement.lang = locale; localStorage.setItem('locale', locale) }, [locale])
  const value = useMemo(() => ({ locale, setLocale, t: (key: string) => messages[locale][key] ?? key }), [locale])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useLanguage() {
  const value = useContext(I18nContext)
  if (!value) throw new Error('useLanguage must be used within LanguageProvider')
  return value
}

export function localized(value: Record<Locale, string>, locale: Locale) { return value[locale] }
