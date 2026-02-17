export const services = [
  {
    id: "tax-consulting",
    title: "Налоговый консалтинг и безопасность",
    category: "Финансы и право",
    description: "Комплексный анализ налоговых рисков и разработка стратегий безопасности для вашего бизнеса.",
    slug: "tax-consulting-and-security"
  },
  {
    id: "business-structuring",
    title: "Структурирование бизнеса и владельческий контроль",
    category: "Корпоративное управление",
    description: "Создание прозрачных и эффективных структур владения и управления активами.",
    slug: "business-structuring"
  },
  {
    id: "crisis-management",
    title: "Антикризисное управление и банкротство",
    category: "Финансы и право",
    description: "Профессиональная поддержка в сложных экономических ситуациях и процедурах банкротства.",
    slug: "crisis-management"
  },
  {
    id: "criminal-defense",
    title: "УГОЛОВНО-ПРАВОВАЯ ЗАЩИТА",
    category: "Защита бизнеса",
    description: "Защита интересов бизнеса и его владельцев в рамках уголовного судопроизводства.",
    slug: "criminal-legal-protection"
  },
  {
    id: "blockchain-defi",
    title: "BLOCKCHAIN, DEFI И ЦИФРОВЫЕ АКТИВЫ",
    category: "Технологии",
    description: "Юридическое сопровождение проектов в сфере децентрализованных финансов и блокчейна.",
    slug: "blockchain-defi-digital-assets"
  },
  {
    id: "ai-systems",
    title: "НАСТРОЙКА ВНУТРЕННИХ СИСТЕМ С ИСПОЛЬЗОВАНИЕМ НЕЙРОСЕТЕЙ",
    category: "Технологии",
    description: "Внедрение ИИ-решений для оптимизации юридических и бизнес-процессов.",
    slug: "ai-internal-systems"
  },
  {
    id: "digital-it-law",
    title: "ЦИФРОВОЕ И IT-ПРАВО",
    category: "Технологии",
    description: "Правовое регулирование в сфере информационных технологий и цифровых сервисов.",
    slug: "digital-it-law"
  },
  {
    id: "ma-deals",
    title: "СОПРОВОЖДЕНИЕ СДЕЛОК M&A",
    category: "Корпоративное управление",
    description: "Полный цикл сопровождения сделок по слиянию и поглощению.",
    slug: "ma-deals"
  },
  {
    id: "foreign-trade",
    title: "ВНЕШНЕЭКОНОМИЧЕСКАЯ ДЕЯТЕЛЬНОСТЬ (ВЭД)",
    category: "Международное право",
    description: "Юридическая поддержка международных торговых операций и логистики.",
    slug: "foreign-economic-activity"
  },
  {
    id: "investment-incentives",
    title: "ИНВЕСТИЦИОННЫЕ ЛЬГОТЫ И ГОСПОДДЕРЖКА",
    category: "Финансы и право",
    description: "Помощь в получении государственных преференций и льгот для инвестиционных проектов.",
    slug: "investment-incentives"
  },
  {
    id: "management-consulting",
    title: "УПРАВЛЕНЧЕСКИЙ КОНСАЛТИНГ И КОУЧИНГ",
    category: "Корпоративное управление",
    description: "Развитие лидерских компетенций и оптимизация систем управления.",
    slug: "management-consulting"
  },
  {
    id: "negotiations-mediation",
    title: "ПЕРЕГОВОРЫ И МЕДИАЦИЯ",
    category: "Защита бизнеса",
    description: "Досудебное урегулирование споров и профессиональное ведение переговоров.",
    slug: "negotiations-mediation"
  },
  {
    id: "valuation-expertise",
    title: "ОЦЕНКА И ЭКОНОМИЧЕСКИЕ ЭКСПЕРТИЗЫ",
    category: "Финансы и право",
    description: "Независимая оценка активов и проведение сложных экономических экспертиз.",
    slug: "valuation-expertise"
  }
];

export const categories = Array.from(new Set(services.map(s => s.category)));
