import type {CoreServiceCategory, ExtraServiceItem, PackageItem} from '../types';

/**
 * Four core accounting service categories strictly derived from the client-approved
 * scope (Bookkeeping, Tax, Year-End Accounting, and Financial Control & Review).
 */
export const CORE_SERVICE_CATEGORIES: CoreServiceCategory[] = [
  {
    id: 'bookkeeping-administration',
    number: '01',
    icon: 'book',
    title: {
      nl: 'Boekhouding & Financiële Administratie',
      en: 'Bookkeeping & Financial Administration',
    },
    description: {
      nl: 'Een overzichtelijke, actuele en zorgvuldig ingerichte administratie als stevige basis voor jouw onderneming.',
      en: 'Clear, up-to-date, and carefully structured financial administration as a solid foundation for your business.',
    },
    items: {
      nl: [
        'Verwerken en boeken van inkoop- en verkoopfacturen.',
        'Bijhouden van het kasboek.',
        'Verwerken van bankmutaties en bankboekingen.',
        'Verwerken van memoriaalboekingen.',
        'Inzicht in inkomsten en uitgaven.',
      ],
      en: [
        'Processing and booking purchase and sales invoices.',
        'Maintaining the cash book.',
        'Processing bank transactions and bank entries.',
        'Processing journal entries (memoriaalboekingen).',
        'Clear insight into income and expenses.',
      ],
    },
    contactSubjectIndex: 0,
  },
  {
    id: 'tax-services',
    number: '02',
    icon: 'tax',
    title: {
      nl: 'Belastingzaken & Fiscale Ondersteuning',
      en: 'Tax Services',
    },
    description: {
      nl: 'Tijdige en nauwkeurige afhandeling van jouw btw-verplichtingen en praktische ondersteuning bij fiscale vragen.',
      en: 'Accurate, timely handling of your VAT obligations alongside practical support for tax-related questions.',
    },
    items: {
      nl: [
        'Periodieke btw-aangiften (per kwartaal).',
        'ICP-aangiften (indien van toepassing).',
        'Controle van de btw-administratie.',
        'Opstellen en indienen van suppletieaangiften.',
        'Ondersteuning bij fiscale vragen.',
      ],
      en: [
        'Periodic quarterly VAT returns.',
        'ICP declarations (where applicable).',
        'Review of VAT administration.',
        'Preparing and filing VAT correction returns (suppletieaangiften).',
        'Support with tax-related questions.',
      ],
    },
    contactSubjectIndex: 1,
  },
  {
    id: 'year-end-accounting',
    number: '03',
    icon: 'file',
    title: {
      nl: 'Jaarafsluiting & Financiële Rapportages',
      en: 'Year-End Accounting & Financial Statements',
    },
    description: {
      nl: 'Betrouwbare jaarstukken en heldere rapportages waarmee je precies weet hoe jouw onderneming presteert.',
      en: 'Reliable annual statements and clear financial reporting so you know exactly how your business performs.',
    },
    items: {
      nl: [
        'Opstellen van de jaarlijkse balans.',
        'Opstellen van de winst- en verliesrekening.',
        'Periodieke financiële overzichten en rapportages.',
        'Zorgvuldige afsluiting van de boekhouding.',
      ],
      en: [
        'Preparation of the annual balance sheet.',
        'Preparation of the profit & loss statement.',
        'Periodic financial overviews and reports.',
        'Careful year-end closing of financial records.',
      ],
    },
    contactSubjectIndex: 2,
  },
  {
    id: 'financial-control',
    number: '04',
    icon: 'shield',
    title: {
      nl: 'Financiële Controle & Beoordeling',
      en: 'Financial Control & Review',
    },
    description: {
      nl: 'Extra zekerheid dankzij gestructureerde controle van boekingen, btw-registraties en financiële dossiers.',
      en: 'Added confidence through structured review of entries, VAT records, and complete financial files.',
    },
    items: {
      nl: [
        'Controleren en verwerken van de financiële administratie.',
        'Controle van de btw-administratie vóór aangifte.',
        'Controle en afsluiting van de jaaradministratie.',
        'Beoordelen en controleren van WBSO-aanvragen.',
      ],
      en: [
        'Reviewing and verifying financial administration.',
        'Pre-filing review of VAT administration.',
        'Review and closing of annual records.',
        'Reviewing and checking WBSO applications.',
      ],
    },
    contactSubjectIndex: 5,
  },
];

/**
 * Six client-approved advisory services for the "Meer dan alleen boekhouding" section.
 * Copy strictly follows the client's original Dutch scope and accurate English translations.
 */
export const EXTRA_SERVICES: ExtraServiceItem[] = [
  {
    id: 'business-plans',
    number: '01',
    icon: 'compass',
    title: {
      nl: 'Ondernemingsplannen en bedrijfsplanning',
      en: 'Business Plans & Planning',
    },
    description: {
      nl: 'Een doordacht financieel plan en heldere structuur om jouw idee of groeiplan stevig te onderbouwen.',
      en: 'A thoughtful financial plan and clear structure to give your business idea or growth strategy a solid foundation.',
    },
  },
  {
    id: 'startup-guidance',
    number: '02',
    icon: 'rocket',
    title: {
      nl: 'Begeleiding bij het starten van een onderneming',
      en: 'Guidance for Starting a Business',
    },
    description: {
      nl: 'Praktische ondersteuning vanaf de eerste stap, zodat jouw administratie direct goed is ingericht.',
      en: 'Practical guidance right from day one, ensuring your financial setup starts clean and organised.',
    },
  },
  {
    id: 'kvk-registration',
    number: '03',
    icon: 'building',
    title: {
      nl: 'KVK-inschrijving',
      en: 'KVK Chamber of Commerce Registration',
    },
    description: {
      nl: 'Heldere begeleiding bij de voorbereiding en inschrijving bij de Kamer van Koophandel.',
      en: 'Straightforward assistance preparing and completing your registration with the Dutch Chamber of Commerce.',
    },
  },
  {
    id: 'payroll',
    number: '04',
    icon: 'users',
    title: {
      nl: 'Salarisadministratie en loonstroken',
      en: 'Payroll Administration & Payslips',
    },
    description: {
      nl: 'Zorgvuldige verwerking van loonadministratie en tijdige loonstroken, wanneer dit voor jouw onderneming van toepassing is.',
      en: 'Accurate payroll processing and timely payslips whenever your business requires them.',
    },
  },
  {
    id: 'wbso-subsidies',
    number: '05',
    icon: 'lightbulb',
    title: {
      nl: 'WBSO- en innovatiesubsidies',
      en: 'WBSO & Innovation Subsidies',
    },
    description: {
      nl: 'Ondersteuning, beoordeling en advies rondom WBSO-aanvragen en relevante innovatiesubsidies.',
      en: 'Support, review, and practical advice for WBSO applications and relevant innovation subsidies.',
    },
  },
  {
    id: 'financial-reports',
    number: '06',
    icon: 'chart',
    title: {
      nl: 'Financiële rapportages en jaarafsluitingen',
      en: 'Financial Reporting & Year-End Closing',
    },
    description: {
      nl: 'Betrouwbare jaarafsluitingen, balansen, winst- en verliesrekeningen en periodieke overzichten.',
      en: 'Reliable annual closings, balance sheets, profit & loss statements, and periodic financial overviews.',
    },
  },
];

/**
 * Three client-approved commercial service packages.
 * No prices, discounts, or unverified guarantees are invented.
 */
export const PACKAGES: PackageItem[] = [
  {
    id: 'basis',
    tier: '01',
    name: {
      nl: 'Basis',
      en: 'Basis',
    },
    subtitle: {
      nl: 'Administratie',
      en: 'Administration',
    },
    badge: {
      nl: 'Voor startende ondernemers',
      en: 'For starting entrepreneurs',
    },
    description: {
      nl: 'Een betrouwbare basis voor jouw financiële administratie.',
      en: 'A reliable foundation for your financial administration.',
    },
    additionalDescription: {
      nl: 'Met ons Basis-pakket wordt jouw administratie overzichtelijk en zorgvuldig bijgehouden.',
      en: 'With our Basis package, your financial records are kept clear, structured, and up to date.',
    },
    features: {
      nl: [
        'Verwerken en boeken van inkoopfacturen.',
        'Verwerken en boeken van verkoopfacturen.',
        'Bijhouden van het kasboek.',
        'Verwerken van bankmutaties en bankboekingen.',
        'Verwerken van memoriaalboekingen.',
        'Controleren en verwerken van de financiële administratie.',
        'Inzicht in inkomsten en uitgaven.',
        'Periodiek financieel overzicht.',
      ],
      en: [
        'Processing and booking purchase invoices.',
        'Processing and booking sales invoices.',
        'Maintaining the cash book.',
        'Processing bank transactions and bank entries.',
        'Processing journal entries (memoriaalboekingen).',
        'Reviewing and processing financial records.',
        'Clear insight into income and expenses.',
        'Periodic financial overview.',
      ],
    },
    ctaLabel: {
      nl: 'Kies Basis-pakket',
      en: 'Inquire about Basis',
    },
    contactSubjectIndex: 0,
  },
  {
    id: 'compleet',
    tier: '02',
    name: {
      nl: 'Compleet',
      en: 'Compleet',
    },
    subtitle: {
      nl: 'Boekhouding & belastingzaken',
      en: 'Bookkeeping & Tax Services',
    },
    badge: {
      nl: 'Populaire keuze',
      en: 'Popular choice',
    },
    featured: true,
    description: {
      nl: 'Jouw boekhouding en belastingadministratie professioneel geregeld.',
      en: 'Your bookkeeping and tax administration professionally managed.',
    },
    additionalDescription: {
      nl: 'Met het Compleet-pakket verzorgen wij jouw financiële administratie en ondersteunen wij je bij de belangrijkste fiscale verplichtingen.',
      en: 'With the Compleet package, we take care of your financial administration and support you with your key tax obligations.',
    },
    inheritsLabel: {
      nl: 'Alles uit het Basis-pakket, plus:',
      en: 'Everything in the Basis package, plus:',
    },
    features: {
      nl: [
        'Periodieke btw-aangiften (per kwartaal).',
        'ICP-aangiften (indien van toepassing).',
        'Controle van de btw-administratie.',
        'Opstellen en indienen van suppletieaangiften.',
        'Opstellen van de jaarlijkse balans.',
        'Opstellen van de winst- en verliesrekening.',
        'Financiële rapportages.',
        'Controle en afsluiting van de administratie.',
        'Ondersteuning bij fiscale vragen.',
      ],
      en: [
        'Periodic VAT returns (quarterly).',
        'ICP declarations (where applicable).',
        'Review of VAT administration.',
        'Preparing and filing VAT correction returns (suppletieaangiften).',
        'Preparation of the annual balance sheet.',
        'Preparation of the profit & loss statement.',
        'Financial reporting.',
        'Review and closing of financial records.',
        'Support with tax-related questions.',
      ],
    },
    ctaLabel: {
      nl: 'Kies Compleet-pakket',
      en: 'Inquire about Compleet',
    },
    contactSubjectIndex: 1,
  },
  {
    id: 'premium',
    tier: '03',
    name: {
      nl: 'Premium',
      en: 'Premium',
    },
    subtitle: {
      nl: 'Complete financiële dienstverlening',
      en: 'Complete Financial Services',
    },
    badge: {
      nl: 'Uitgebreide ondersteuning',
      en: 'Comprehensive support',
    },
    description: {
      nl: 'Meer overzicht, persoonlijke begeleiding en ondersteuning bij de groei van jouw onderneming.',
      en: 'Greater clarity, personal guidance, and support as your business grows.',
    },
    additionalDescription: {
      nl: 'Met het Premium-pakket profiteer je van uitgebreide administratieve en financiële ondersteuning. Wij helpen je niet alleen met jouw boekhouding, maar ook met de financiële en zakelijke ontwikkeling van je onderneming.',
      en: 'With the Premium package, you benefit from extensive administrative and financial support. We assist not only with bookkeeping, but also with the financial and commercial development of your business.',
    },
    inheritsLabel: {
      nl: 'Alles uit het Compleet-pakket, plus:',
      en: 'Everything in the Compleet package, plus:',
    },
    features: {
      nl: [
        'Uitgebreide financiële administratie.',
        'Salarisadministratie en loonstroken, indien van toepassing.',
        'Opstellen van balans en winst- en verliesrekening.',
        'Financiële rapportages en advies.',
        'Ondersteuning bij WBSO-aanvragen.',
        'Beoordelen en controleren van WBSO-aanvragen.',
        'Advies over innovatiesubsidies.',
        'Ondersteuning bij subsidieaanvragen.',
        'Opstellen van ondernemingsplannen.',
        'Begeleiding bij het starten van een onderneming.',
        'Ondersteuning bij inschrijving bij de Kamer van Koophandel (KVK).',
        'Persoonlijk financieel en ondernemingsadvies.',
      ],
      en: [
        'Comprehensive financial administration.',
        'Payroll administration and payslips, where applicable.',
        'Preparation of balance sheet and profit & loss statement.',
        'Financial reporting and advice.',
        'Support with WBSO applications.',
        'Reviewing and verifying WBSO applications.',
        'Advice on innovation subsidies.',
        'Support with subsidy applications.',
        'Preparing business plans.',
        'Guidance when starting a business.',
        'Support with Chamber of Commerce (KVK) registration.',
        'Personal financial and business advisory.',
      ],
    },
    ctaLabel: {
      nl: 'Kies Premium-pakket',
      en: 'Inquire about Premium',
    },
    contactSubjectIndex: 2,
  },
];
