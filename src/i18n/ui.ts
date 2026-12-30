export const languages = { is: 'Íslenska', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'is';

const ui = {
  is: {
    'nav.home': 'Heim',
    'nav.services': 'Þjónusta',
    'nav.news': 'Fréttir',
    'nav.about': 'Um okkur',
    'nav.team': 'Teymið',
    'nav.faq': 'Spurt og svarað',
    'nav.contact': 'Hafðu samband',
    'nav.portal': 'Mínar síður',
    'nav.menu': 'Valmynd',
    'nav.switch': 'English',
    'footer.services': 'Þjónusta',
    'footer.company': 'Fyrirtækið',
    'footer.contact': 'Hafðu samband',
    'footer.equality': 'Jafnréttis- og sjálfbærnistefna',
    'footer.privacy': 'Persónuvernd',
    'footer.tagline':
      'Inngripslaus flæðimæling sem tengir verksmiðjur við rauntímagögn um vatnsnotkun.',
    'cta.readMore': 'Lesa meira',
    'cta.allNews': 'Allar fréttir',
    'cta.allServices': 'Öll þjónusta',
    'cta.back': 'Til baka',
    'cta.knowMore': 'Viltu vita meira?',
    'cta.knowMoreText': 'Við svörum gjarnan spurningum um lausnirnar okkar.',
    'news.otherLang': 'Á ensku',
    'news.empty': 'Engar fréttir enn.',
    'news.by': 'Höfundur',
    'news.more': 'Fleiri fréttir',
    'team.linkedin': 'LinkedIn',
    'team.meet': 'Kynntu þér teymið',
    'team.others': 'Aðrir í teyminu',
    'service.others': 'Önnur þjónusta',
    'contact.name': 'Nafn',
    'contact.email': 'Netfang',
    'contact.company': 'Fyrirtæki',
    'contact.message': 'Skilaboð',
    'contact.send': 'Senda',
    'contact.error': 'Ekki tókst að senda skilaboðin. Reyndu aftur eða sendu okkur póst á',
    'contact.phone': 'Sími',
    'contact.address': 'Heimilisfang',
    'contact.map': 'Opna í korti',
    'contact.privacy': 'Við notum upplýsingarnar eingöngu til að svara fyrirspurninni.',
    'skip': 'Fara í efni',
  },
  en: {
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.news': 'News',
    'nav.about': 'About',
    'nav.team': 'Team',
    'nav.faq': 'FAQ',
    'nav.contact': 'Get in touch',
    'nav.portal': 'My page',
    'nav.menu': 'Menu',
    'nav.switch': 'Íslenska',
    'footer.services': 'Services',
    'footer.company': 'Company',
    'footer.contact': 'Contact',
    'footer.equality': 'Equality & Sustainability',
    'footer.privacy': 'Privacy',
    'footer.tagline':
      'Non-invasive flow measurement that connects factories to real-time water data.',
    'cta.readMore': 'Read more',
    'cta.allNews': 'All news',
    'cta.allServices': 'All services',
    'cta.back': 'Back',
    'cta.knowMore': 'Want to know more?',
    'cta.knowMoreText': 'We are happy to answer any questions about our solutions.',
    'news.otherLang': 'In Icelandic',
    'news.empty': 'No news yet.',
    'news.by': 'By',
    'news.more': 'More news',
    'team.linkedin': 'LinkedIn',
    'team.meet': 'Meet the team',
    'team.others': 'Rest of the team',
    'service.others': 'Other services',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.company': 'Company',
    'contact.message': 'Message',
    'contact.send': 'Send',
    'contact.error': 'Your message could not be sent. Please try again or email us at',
    'contact.phone': 'Phone',
    'contact.address': 'Address',
    'contact.map': 'Open in maps',
    'contact.privacy': 'We only use this information to reply to your enquiry.',
    'skip': 'Skip to content',
  },
} as const;

export type UIKey = keyof (typeof ui)['is'];

export function t(lang: Lang, key: UIKey): string {
  return ui[lang][key];
}

export function otherLang(lang: Lang): Lang {
  return lang === 'is' ? 'en' : 'is';
}

/** Path for a route in a given language, e.g. href('en', '/services/') -> '/en/services/' */
export function href(lang: Lang, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? clean : `/${lang}${clean === '/' ? '/' : clean}`;
}

/** Strip the language prefix from a pathname. */
export function stripLang(pathname: string): string {
  const stripped = pathname.replace(/^\/en(?=\/|$)/, '');
  return stripped === '' ? '/' : stripped;
}

export function formatDate(date: Date, lang: Lang): string {
  return date.toLocaleDateString(lang === 'is' ? 'is-IS' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
