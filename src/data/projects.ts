import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'english-learning',
    number: '01',
    size: 'featured',
    accent: 'blue',
    stack: ['Next.js 14', 'TypeScript', 'Prisma', 'PostgreSQL', 'Redis', 'Strapi', 'Docker', 'Monorepo'],
    gallery: [
      '/projects/english-learning/slide-1.jpg',
      '/projects/english-learning/slide-2.jpg',
      '/projects/english-learning/slide-3.jpg',
      '/projects/english-learning/slide-4.jpg',
      '/projects/english-learning/slide-5.jpg',
      '/projects/english-learning/slide-6.jpg',
      '/projects/english-learning/slide-9.jpg',
      '/projects/english-learning/slide-10.jpg',
    ],
    details: {
      uk: [
        'Розробила multi-provider AI-шар (OpenRouter, Google Gemini, DeepSeek) з автоматичним fallback.',
        'Створила структуровані промпти з валідацією Zod та кешуванням хешів у Redis для зниження затримки та вартості API.',
        'Змоделювала 15+ сутностей Prisma та 30+ Route Handlers для авторизації, планів, вправ, оцінювання й аналітики.',
        'Впровадила NextAuth.js з JWT-сесіями.',
        'Запакувала PostgreSQL, Redis і Strapi через Docker Compose.',
        'Додала Vitest-тести для AI fallback, оцінювання вправ і логіки прогресу.',
      ],
      en: [
        'Built a multi-provider AI layer (OpenRouter, Google Gemini, DeepSeek) with automatic fallback.',
        'Created structured prompts with Zod validation and hash caching in Redis to reduce latency and API costs.',
        'Modeled 15+ Prisma entities and 30+ Route Handlers for auth, plans, exercises, grading, and analytics.',
        'Implemented NextAuth.js with JWT sessions.',
        'Containerized PostgreSQL, Redis, and Strapi with Docker Compose.',
        'Added Vitest coverage for AI fallback, exercise grading, and progress logic.',
      ],
    },
    caseStudy: {
      uk: {
        stats: [
          { value: '24', label: 'граматичні шаблони' },
          { value: '15+', label: 'сутностей Prisma' },
          { value: '60–80%', label: 'економія на AI API' },
        ],
        longDescription:
          'Lingua AI — це end-to-end платформа для вивчення англійської від A1 до C2, де детерміновані граматичні шаблони поєднуються з генеративним AI. Система сама визначає рівень, будує карту прогалин, формує персональний план і повертає помилки в наступні вправи, щоб учень працював саме над слабкими місцями.',
        challenge: {
          title: 'Проблема',
          items: [
            'Ненадійність AI: моделі можуть генерувати граматично неправильні речення, орієнтуючись на ймовірність наступного слова, а не на правила.',
            'Високі витрати: один AI-провайдер призводить до високих витрат та пауз при перевищенні лімітів.',
            'Складна архітектура БД: ієрархія рівнів, тем, вправ, планів і помилок вимагала швидкої навігації.',
            'Адаптивність і формати: потрібно визначати слабкі місця учня та підтримувати веб- і PDF-практику.',
          ],
        },
        solution: {
          title: 'Рішення',
          items: [
            'Гібридна архітектура "24 JSON-шаблони + AI" для рівнів A1-C2 гарантує граматику, а крос-чек двох LLM-моделей позначає розбіжності статусом "потребує перевірки".',
            'Multi-provider ланцюжок (OpenRouter → Gemini Flash → DeepSeek) з автоматичним fallback і кешуванням хешів промптів у Redis (економія 60–80%).',
            'Prisma schema на 15+ сутностей та 150+ індексів у PostgreSQL 16 з гнучкими JSON-полями для структурованих вправ.',
            'Алгоритм карти прогалин (TopicInsight) з порогом 80%+ на тему, двостороннє оцінювання перекладу та PDF-експорт із рукописними полями.',
          ],
        },
        architecture: [
          {
            theme: 'Надійність та точність AI',
            challenge:
              'AI-моделі можуть генерувати граматично неправильні речення, орієнтуючись на ймовірність наступного слова, а не на правила.',
            solution:
              'Гібридна архітектура "24 JSON-шаблони + AI" для рівнів A1-C2 гарантує граматику, а крос-чек двох різних LLM-моделей позначає розбіжності статусом "потребує перевірки".',
          },
          {
            theme: 'Витрати та відмовостійкість',
            challenge: 'Один AI-провайдер призводить до високих витрат та пауз при перевищенні лімітів.',
            solution:
              'Multi-provider ланцюжок (OpenRouter → Gemini Flash → DeepSeek) з автоматичним fallback і кешуванням хешів промптів у Redis (економія 60–80%).',
          },
          {
            theme: 'Архітектура бази даних',
            challenge:
              'Складна ієрархія рівнів, тем, вправ, персональних планів та трекінгу помилок вимагала швидкої навігації.',
            solution:
              'Prisma schema на 15+ сутностей та 150+ індексів у PostgreSQL 16 з гнучкими JSON-полями для структурованих вправ.',
          },
          {
            theme: 'Адаптивність та формати',
            challenge:
              'Потрібно визначати слабкі місця учня та контролювати засвоєння теми практику як у вебі, так і на папері.',
            solution:
              'Алгоритм карти прогалин (TopicInsight) з порогом 80%+ на тему, двостороннє оцінювання перекладу та PDF-експорт із рукописними полями.',
          },
        ],
        features: {
          title: 'Ключові можливості',
          items: [
            'Адаптивний тест рівня: від A1 до C2 з розрахунком прогалин.',
            'Щоденний фокус: одна активна тема, перехід далі лише після 80%+ засвоєння.',
            'Робота над помилками: повторне проходження лише проблемних речень. AI включає минулі помилки у нові вправи.',
            "Тренер пам'яті: флеш-картки та тренажер правопису.",
            'Історії для закріплення: короткі тексти на пройдену тему з кліками по словах.',
            'Експорт у PDF: pdf-lib для створення аркушів з рукописними полями.',
            'Озвучка вимови: інтеграція Web Speech API.',
          ],
        },
        results: {
          title: 'Результати',
          items: [
            'Гарантована граматична правильність завдяки шаблонам.',
            'Зниження витрат на AI API на 60–80% завдяки кешуванню та шаблонам.',
            'Користувач постійно працює над своїми прогалинами, а не перетерплює вже вивчене.',
            'Єдине джерело правди для типів завдяки Monorepo.',
            '«One command» setup для повної інфраструктури (Docker Compose).',
            'MVP у фінальній стадії: 24 JSON-шаблони, Prisma schema (15+ сутностей), AI-провайдери з fallback, автентифікація, тест рівня, генерація плану, щоденний фокус, оцінювання та розбір помилок.',
          ],
        },
        stack: [
          'Next.js 14',
          'TypeScript',
          'Prisma ORM',
          'PostgreSQL 16',
          'Redis 7',
          'Strapi 5',
          'Docker Compose',
          'NextAuth.js',
          'Tailwind CSS',
          'shadcn/ui',
          'Vitest',
          'pnpm + Turborepo',
        ],
      },
      en: {
        stats: [
          { value: '24', label: 'grammar templates' },
          { value: '15+', label: 'Prisma entities' },
          { value: '60–80%', label: 'AI API cost savings' },
        ],
        longDescription:
          "Lingua AI is an end-to-end English learning platform for A1–C2 that combines deterministic grammar templates with generative AI. The system assesses the learner's level, builds a gap map, generates a personal plan, and recycles mistakes into future exercises so every session targets the learner's weak spots.",
        challenge: {
          title: 'Challenge',
          items: [
            'AI unreliability: models can generate grammatically incorrect sentences by optimizing for next-token probability instead of grammar rules.',
            'High costs: a single AI provider leads to high spend and pauses when rate limits are hit.',
            'Complex database architecture: a hierarchy of levels, topics, exercises, plans, and mistakes required fast navigation.',
            'Adaptivity and formats: the system had to detect weak spots and support both web and paper practice.',
          ],
        },
        solution: {
          title: 'Solution',
          items: [
            'Hybrid "24 JSON templates + AI" architecture for A1-C2 guarantees grammar, while cross-checking two LLM models flags mismatches as "needs review".',
            'Multi-provider chain (OpenRouter → Gemini Flash → DeepSeek) with automatic fallback and Redis prompt-hash caching (60–80% savings).',
            'Prisma schema with 15+ entities and 150+ indexes in PostgreSQL 16 with flexible JSON fields for structured exercises.',
            'Gap-map algorithm (TopicInsight) with an 80%+ topic threshold, two-sided translation grading, and PDF export with handwriting fields.',
          ],
        },
        architecture: [
          {
            theme: 'AI reliability and accuracy',
            challenge:
              'AI models can generate grammatically incorrect sentences by optimizing for next-token probability instead of grammar rules.',
            solution:
              'Hybrid "24 JSON templates + AI" architecture for A1-C2 guarantees grammar, while cross-checking two different LLM models flags mismatches as "needs review".',
          },
          {
            theme: 'Costs and resilience',
            challenge: 'A single AI provider leads to high costs and pauses when rate limits are hit.',
            solution:
              'Multi-provider chain (OpenRouter → Gemini Flash → DeepSeek) with automatic fallback and Redis prompt-hash caching (60–80% savings).',
          },
          {
            theme: 'Database architecture',
            challenge:
              'A complex hierarchy of levels, topics, exercises, personal plans, and mistake tracking required fast navigation.',
            solution:
              'Prisma schema with 15+ entities and 150+ indexes in PostgreSQL 16 with flexible JSON fields for structured exercises.',
          },
          {
            theme: 'Adaptivity and formats',
            challenge:
              'The system had to identify weak spots and track topic mastery through both web and paper practice.',
            solution:
              'Gap-map algorithm (TopicInsight) with an 80%+ topic threshold, two-sided translation grading, and PDF export with handwriting fields.',
          },
        ],
        features: {
          title: 'Key Features',
          items: [
            'Adaptive level test: A1 to C2 with gap calculation.',
            'Daily focus: one active topic, progression only after 80%+ mastery.',
            'Mistake practice: retry only the problematic sentences. AI injects past mistakes into new exercises.',
            'Memory trainer: flashcards and a spelling trainer.',
            'Reinforcement stories: short texts on the completed topic with clickable words.',
            'PDF export: pdf-lib for printable worksheets with handwriting fields.',
            'Pronunciation playback: Web Speech API integration.',
          ],
        },
        results: {
          title: 'Results',
          items: [
            'Guaranteed grammatical correctness thanks to templates.',
            '60–80% lower AI API costs through caching and templates.',
            'Learners continuously work on their gaps instead of grinding through material they already know.',
            'Single source of truth for types thanks to the monorepo.',
            '"One command" setup for the entire infrastructure (Docker Compose).',
            'MVP in final stage: 24 JSON templates, Prisma schema (15+ entities), AI providers with fallback, authentication, level test, plan generation, daily focus, grading, and mistake breakdown.',
          ],
        },
        stack: [
          'Next.js 14',
          'TypeScript',
          'Prisma ORM',
          'PostgreSQL 16',
          'Redis 7',
          'Strapi 5',
          'Docker Compose',
          'NextAuth.js',
          'Tailwind CSS',
          'shadcn/ui',
          'Vitest',
          'pnpm + Turborepo',
        ],
      },
    },
  },
  {
    id: 'art-metall-erp',
    number: '07',
    size: 'standard',
    accent: 'indigo',
    stack: ['React 18', 'TypeScript', 'Vite', 'MobX', 'TanStack Table', 'React Hook Form', 'Zod', 'React Flow'],
    gallery: [
      '/projects/art-metall-erp/slide-1.png',
      '/projects/art-metall-erp/slide-2.png',
      '/projects/art-metall-erp/slide-3.png',
      '/projects/art-metall-erp/slide-4.png',
      '/projects/art-metall-erp/slide-5.png',
      '/projects/art-metall-erp/slide-6.png',
      '/projects/art-metall-erp/slide-7.png',
      '/projects/art-metall-erp/slide-8.png',
    ],
    details: {
      uk: ['Детальний кейс нижче.'],
      en: ['Detailed case study below.'],
    },
    caseStudy: {
      uk: {
        stats: [
          { value: '600+', label: 'файлів' },
          { value: '300+', label: 'API-ендпоінтів' },
          { value: '14+', label: 'бізнес-модулів' },
        ],
        challenge: {
          title: 'Проблема',
          items: [
            "Роз'єднані процеси: управління складом, закупівлі, бюджетні узгодження, орг-схема співробітників та звітність велися в різних інструментах (Excel, папки, старі системи).",
            'Складна рольова модель: одна заявка проходить через кілька відділів з різними правами доступу (конструктор → менеджер із закупівель → менеджер з постачання → фінансовий директор / генеральний директор) → комірник.',
            'Високе навантаження на UI: робота з великими таблицями вимагала інлайн-фільтрації, масових дій, закріплення колонок та експорту в Excel.',
            'Інтеграція другого проєкту: потрібно було вбудувати незалежний проєкт LMS в загальну оболонку, не змішуючи кодові бази.',
          ],
        },
        solution: {
          title: 'Рішення',
          items: [
            'Масштабний веб-портал на React 18 + TypeScript + Vite з модульною архітектурою (Feature-Sliced).',
            'Кодова база: 600+ файлів, 300+ типізованих API-ендпоінтів, 14+ великих бізнес-модулів.',
            'Стан: глобальне управління станом на MobX (універсальна модель MobXModel<T> для кешування, що знижує кількість запитів).',
            'Таблиці: кастомна бібліотека на TanStack Table з інлайн-фільтрами в заголовках, закріпленням колонок, ресайзом та масовими діями (затвердження, повернення, видалення).',
            'Форми: React Hook Form + Zod з масками телефонів/чисел та інлайн-редагуванням прямо в таблицях.',
            'Рольова модель (RBAC): доступ на рівні роутів, хуків та компонентів (перевірка create/update/delete/index).',
          ],
        },
        architecture: [
          {
            theme: "Роз'єднані процеси",
            challenge:
              'Управління складом, закупівлі, бюджетні узгодження та звітність велися в різних інструментах (Excel, папки, старі системи).',
            solution:
              "Створено єдиний масштабний веб-портал на React 18 + TypeScript + Vite з модульною архітектурою, який об'єднав усі бізнес-процеси в одному інтерфейсі.",
          },
          {
            theme: 'Складна рольова модель',
            challenge:
              'Одна заявка проходить через кілька відділів з різними правами доступу (конструктор → менеджер із закупівель → менеджер з постачання → фінансовий директор / генеральний директор) → комірник.',
            solution: 'Впроваджено багаторівневу RBAC-модель з перевіркою прав на рівні роутів, хуків та компонентів.',
          },
          {
            theme: 'Високе навантаження на UI',
            challenge:
              'Робота з великими таблицями (інлайн-фільтрація, масові дії, закріплення колонок) вимагала високої продуктивності.',
            solution:
              'Створено кастомну бібліотеку таблиць на TanStack Table з інлайн-фільтрами, закріпленням колонок, ресайзом та масовими діями.',
          },
          {
            theme: 'Інтеграція другого проєкту',
            challenge: 'Потрібно було вбудувати незалежний проєкт (LMS) в загальну оболонку, не змішуючи кодові бази.',
            solution:
              'Проект підключено як ізольований "спутниковий" зі своїми роутами та UI, що зберігає його архітектурну незалежність.',
          },
        ],
        features: {
          title: 'Ключові модулі',
          items: [
            'Склади: приймання, відпуск ТМЦ, інвентаризація, розподіл обладнання, робота з комірками та штрих-кодами.',
            'Поставки: заявки на закупівлю, специфікації, логістика (самовивіз / найманий транспорт), відкриті замовлення.',
            'Фінанси: бюджетні заявки, узгодження платежів фінансовим та генеральним директором.',
            'Управління проєктами: конструктор замовлень, воронка узгоджень, історія етапів.',
            'Каталог: номенклатура, характеристики, групи товарів, бренди, контрагенти, контракти.',
            'Співробітники: картки співробітників, зарплата, контакти, орг-схема.',
          ],
        },
        results: {
          title: 'Результати',
          items: [
            'Єдина точка управління підприємством замість розрізнених таблиць.',
            'Чіткий розподіл прав та відповідальності — від комірника до генерального директора.',
            'Висока продуктивність UI при роботі з великими обсягами даних завдяки оптимізованим таблицям та кешуванню на MobX.',
            'Успішна інтеграція LMS в єдину оболонку.',
            'Готовність до масштабування — документація, чітка структура модулів, типізований реєстр API.',
          ],
        },
        stack: [
          'React 18',
          'TypeScript',
          'Vite',
          'MobX',
          'TanStack Table',
          'React Hook Form',
          'Zod',
          'React Flow',
          'Dagre',
          'ElkJS',
          'Axios/Fetch',
          'Feature-Sliced Architecture',
        ],
      },
      en: {
        stats: [
          { value: '600+', label: 'files' },
          { value: '300+', label: 'API endpoints' },
          { value: '14+', label: 'business modules' },
        ],
        challenge: {
          title: 'Challenge',
          items: [
            'Fragmented processes: warehouse management, procurement, budget approvals, org chart, and reporting lived in different tools (Excel, folders, legacy systems).',
            'Complex role model: a single request passed through multiple departments with different permissions (constructor → procurement manager → Head Supply → CFO / CEO) → storekeeper.',
            'Heavy UI load: large tables required inline filtering, bulk actions, column pinning, and Excel export.',
            'Second-project integration: the independent project (LMS) had to be embedded into a shared shell without mixing codebases.',
          ],
        },
        solution: {
          title: 'Solution',
          items: [
            'Large-scale web portal on React 18 + TypeScript + Vite with modular Feature-Sliced architecture.',
            'Codebase: 600+ files, 300+ typed API endpoints, 14+ major business modules.',
            'State: global state management with MobX (universal MobXModel<T> for caching, reducing request volume).',
            'Tables: custom TanStack Table library with header inline filters, column pinning, resizing, and bulk actions (approve, return, delete).',
            'Forms: React Hook Form + Zod with phone/number masks and inline table editing.',
            'Role model (RBAC): access at route, hook (useAccessControl), and component levels (create/update/delete/index checks).',
          ],
        },
        architecture: [
          {
            theme: 'Fragmented processes',
            challenge:
              'Warehouse management, procurement, budget approvals, and reporting lived in different tools (Excel, folders, legacy systems).',
            solution:
              'Built a single large-scale web portal on React 18 + TypeScript + Vite with a modular architecture that united all business processes in one interface.',
          },
          {
            theme: 'Complex role model',
            challenge:
              'A single request passed through multiple departments with different permissions (constructor → procurement manager → Head Supply → CFO / CEO) → storekeeper.',
            solution:
              'Implemented a multi-level RBAC model with permission checks at the route, hook, and component levels.',
          },
          {
            theme: 'Heavy UI load',
            challenge:
              'Working with large tables (inline filtering, bulk actions, column pinning) required high performance.',
            solution:
              'Created a custom table library on TanStack Table with inline filters, column pinning, resizing, and bulk actions.',
          },
          {
            theme: 'Second-project integration',
            challenge: 'The independent project (LMS) had to be embedded into a shared shell without mixing codebases.',
            solution:
              'Connected the project as an isolated satellite project with its own routes and UI, preserving its architectural independence.',
          },
        ],
        features: {
          title: 'Key Modules',
          items: [
            'Warehouses: receiving, material issue, inventory, equipment allocation, bins and barcodes.',
            'Supply: purchase requests, specifications, logistics (self-pickup / hired transport), open orders.',
            'Finance: budget requests, payment approvals by CFO and CEO.',
            'Project Management: order builder, approval funnel, stage history.',
            'Catalog: nomenclature, characteristics, product groups, brands, counterparties, contracts.',
            'HR: employee cards, payroll, contacts, org chart.',
          ],
        },
        results: {
          title: 'Results',
          items: [
            'Single control point for the enterprise instead of scattered spreadsheets.',
            'Clear responsibility split — from storekeeper to CEO.',
            'High UI performance on large datasets through optimized tables and MobX caching.',
            'Successful OnePlatform integration into a unified shell.',
            'Scalability-ready: documentation, clear module structure, typed API registry.',
          ],
        },
        stack: [
          'React 18',
          'TypeScript',
          'Vite',
          'MobX',
          'TanStack Table',
          'React Hook Form',
          'Zod',
          'React Flow',
          'Dagre',
          'ElkJS',
          'Axios/Fetch',
          'Feature-Sliced Architecture',
        ],
      },
    },
  },
  {
    id: 'wine-service-admin',
    number: '02',
    size: 'wide',
    accent: 'violet',
    stack: ['React Query', 'TypeScript', 'Complex Forms', 'Drag & Drop', 'REST API'],
    gallery: [
      '/projects/wine/slide-1.png',
      '/projects/wine/slide-2.png',
      '/projects/wine/slide-3.png',
      '/projects/wine/slide-4.png',
      '/projects/wine/slide-5.png',
      '/projects/wine/slide-6.png',
      '/projects/wine/slide-7.png',
      '/projects/wine/slide-8.png',
      '/projects/wine/slide-9.png',
      '/projects/wine/slide-10.png',
      '/projects/wine/slide-11.png',
      '/projects/wine/slide-12.png',
    ],
    details: {
      uk: [
        "Конструктор шаблонів смакового профілю вина (тип, колір, аромати, смаки, характеристики) з миттєвим прев'ю.",
        'Керування довідниками та багатомовністю (drag-and-drop для списків типів вин, кухонь світу).',
        'Хімічний аналіз і динаміка показників (графіки цукру, pH, алкоголю, кислотності).',
        'Статистика оцінок і фільтрація (за віком, статтю, роками).',
        'Налаштування AI-промптів для сценаріїв (сканер, сомельє, дегустації).',
      ],
      en: [
        'Wine flavor profile template builder (type, color, aromas, tastes, characteristics) with instant preview.',
        'Reference data and multilingual content management (drag-and-drop for wine types and world cuisines).',
        'Chemical analysis and metric dynamics (sugar, pH, alcohol, and acidity charts).',
        'Rating statistics and filtering (by age, gender, and year).',
        'AI prompt configuration for scenarios (scanner, sommelier, tastings).',
      ],
    },
    caseStudy: {
      uk: {
        stats: [
          { value: '10+', label: 'адмін-модулів' },
          { value: '1', label: 'уніфікована таблиця' },
          { value: '4', label: 'типи API-помилок' },
        ],
        challenge: {
          title: 'Проблема',
          items: [
            'У 10+ модулях були різні таблиці з різною логікою сортування, фільтрації та пагінації.',
            'Форми створення вин вимагали пошуку, створення опцій "на льоту", валідації чисел та мініатюр.',
            "Користувачі створювали дублікати вин, які адміністратори об'єднували вручну.",
            'Помилки API (401, 409, 500) оброблялися в кожному компоненті окремо.',
          ],
        },
        solution: {
          title: 'Рішення',
          items: [
            'Створено єдиний компонент та хук на базі TanStack Table із серверною пагінацією та фільтрацією.',
            'Розроблено компонент з пошуком, динамічним створенням опцій, валідацією та розумним позиціонуванням.',
            'Створено модалку Wine Merge для вибору по одному значенню з кожного поля серед усіх дублікатів.',
            'Налаштовано обробник на рівні React Query Cache з автоматичними тостами та ігноруванням помилок валідації (422).',
          ],
        },
        architecture: [
          {
            theme: 'Непослідовні таблиці',
            challenge:
              'У 10+ модулях (вина, виноробні, користувачі, аналізи) були різні таблиці з різною логікою сортування, фільтрації та пагінації.',
            solution: 'Створено єдиний компонент та хук на базі TanStack Table з серверною пагінацією та фільтрацією.',
          },
          {
            theme: 'Складні форми та Combobox',
            challenge:
              'Форми створення вин вимагали пошуку, створення нових опцій "на льоту", валідації чисел та мініатюр зображень.',
            solution:
              'Розроблено компонент, який підтримує пошук, динамічне створення опцій, валідацію та розумне позиціонування (вгору/вниз).',
          },
          {
            theme: 'Дедублікація вин',
            challenge:
              "Користувачі створювали дублікати вин, і адміністраторам потрібно було їх об'єднувати зі збереженням даних.",
            solution:
              'Створено унікальну модалку "Wine Merge", яка дозволяє адміністратору вибрати по одному значенню з кожного поля (назва, рік, регіон) серед усіх дублікатів.',
          },
          {
            theme: 'Глобальна обробка помилок',
            challenge:
              'Помилки API (401, 409, 500) потрібно було обробляти централізовано, без дублювання коду в кожному компоненті.',
            solution:
              'Налаштовано обробник на рівні React Query Cache, який автоматично показує тости для помилок, але ігнорує помилки валідації (422).',
          },
        ],
        features: {
          title: 'Ключові можливості',
          items: [
            'Уніфіковані таблиці: універсальний компонент + хук із серверною пагінацією та фільтрацією.',
            'Складні форми: компонент з пошуком, створенням опцій на льоту та валідацією.',
            'Дедублікація вин: модалка Wine Merge з вибором значень по кожному полю.',
            'Централізовані помилки: React Query Cache з тостами та ігноруванням 422.',
            'Довідники та багатомовність: drag-and-drop для списків типів вин і кухонь світу.',
          ],
        },
        results: {
          title: 'Результати',
          items: [
            'Уніфіковано таблиці в 10+ модулях — єдина логіка сортування, фільтрації та пагінації.',
            'Прискорено створення вин завдяки пошуку та динамічному створенню опцій у формах.',
            "Адміністратори об'єднують дублікати без втрати даних через Wine Merge.",
            'Централізована обробка помилок прибрала дублювання коду з компонентів.',
          ],
        },
        stack: ['React Query', 'TypeScript', 'TanStack Table', 'REST API', 'React Hook Form'],
      },
      en: {
        stats: [
          { value: '10+', label: 'admin modules' },
          { value: '1', label: 'unified table' },
          { value: '4', label: 'API error types' },
        ],
        challenge: {
          title: 'Challenge',
          items: [
            '10+ modules had different tables with different sorting, filtering, and pagination logic.',
            'Wine creation forms required search, on-the-fly option creation, number validation, and image thumbnails.',
            'Users created duplicate wines that admins had to merge manually.',
            'API errors (401, 409, 500) were handled separately in each component.',
          ],
        },
        solution: {
          title: 'Solution',
          items: [
            'Built a unified component and hook on TanStack Table with server-side pagination and filtering.',
            'Developed a complex combobox component with search, dynamic option creation, validation, and smart positioning.',
            'Created the Wine Merge modal to pick one value per field across all duplicates.',
            'Configured a React Query Cache handler with automatic toasts that ignores validation errors (422).',
          ],
        },
        architecture: [
          {
            theme: 'Inconsistent tables',
            challenge:
              'In 10+ modules (wines, wineries, users, analyses) different tables had different sorting, filtering, and pagination logic.',
            solution:
              'Built a unified component and hook (on TanStack Table) with server-side pagination and filtering.',
          },
          {
            theme: 'Complex forms and Combobox',
            challenge:
              'Wine creation forms required search, on-the-fly option creation, number validation, and image thumbnails.',
            solution:
              'Developed the complex combobox component with search, dynamic option creation, validation, and smart positioning (up/down).',
          },
          {
            theme: 'Wine deduplication',
            challenge: 'Users created duplicate wines, and admins needed to merge them while preserving data.',
            solution:
              'Created a unique "Wine Merge" modal that lets an admin pick one value per field (name, year, region) across all duplicates.',
          },
          {
            theme: 'Global error handling',
            challenge:
              'API errors (401, 409, 500) had to be handled centrally without duplicating code in every component.',
            solution:
              'Configured a React Query Cache-level handler that automatically shows toasts for errors but ignores validation errors (422).',
          },
        ],
        features: {
          title: 'Key Features',
          items: [
            'Unified tables: component + hook with server-side pagination and filtering.',
            'Complex forms: complex combobox component with search, on-the-fly options, and validation.',
            'Wine deduplication: Wine Merge modal with per-field value selection.',
            'Centralized errors: React Query Cache with toasts and 422 handling.',
            'Reference data and multilingual content: drag-and-drop for wine types and world cuisines.',
          ],
        },
        results: {
          title: 'Results',
          items: [
            'Unified tables across 10+ modules with one sorting, filtering, and pagination logic.',
            'Faster wine creation thanks to search and dynamic option creation in forms.',
            'Admins merge duplicates without data loss through Wine Merge.',
            'Centralized error handling removed duplicated code from components.',
          ],
        },
        stack: ['React Query', 'TypeScript', 'TanStack Table', 'REST API', 'React Hook Form'],
      },
    },
  },
  {
    id: 'organization-chart',
    number: '03',
    size: 'standard',
    accent: 'cyan',
    stack: ['React', 'TypeScript', 'Vite', 'React Flow', 'Dagre', 'Tailwind CSS', 'Lucide'],
    gallery: [
      '/projects/organization-chart/slide-1.png',
      '/projects/organization-chart/slide-2.png',
      '/projects/organization-chart/slide-3.png',
      '/projects/organization-chart/slide-4.png',
      '/projects/organization-chart/slide-5.png',
    ],
    details: {
      uk: [
        'Кастомні вузли підрозділів і співробітників з лічильниками та списками.',
        'Гнучке авторозташування (React Flow + dagre) для охайного дерева.',
        'Динамічне підвантаження даних при розгортанні вузла.',
        'Динамічне підвантаження співробітників внутрі вузла з пагінацією.',
        'Навігація, масштабування, мінімапа та пошук з підсвічуванням.',
      ],
      en: [
        'Custom department and employee nodes with counters and lists.',
        'Flexible auto-layout (React Flow + dagre) for a clean tree.',
        'Dynamic data loading when a node expands.',
        'Dynamic employee loading within a node with pagination.',
        'Navigation, zoom, minimap, and search with highlighting.',
      ],
    },
    caseStudy: {
      uk: {
        stats: [
          { value: '19', label: 'підрозділів у демо (архітектура — без обмежень)' },
          { value: '5', label: 'записів на порцію (оптимізація рендерингу)' },
          { value: '100%', label: 'покриття пошуком (включно з прихованими даними)' },
        ],
        longDescription:
          'OrgChart — frontend-застосунок для інтерактивного перегляду багаторівневої організаційної структури компанії. Дерево підрозділів візуалізується через React Flow з кастомним вирівнюванням по рівнях, пошуком по всьому довіднику, картками профілів співробітників і збереженням розкритих гілок у sessionStorage. Демо працює на мокових даних і готове до підключення реального API.',
        challenge: {
          title: 'Проблема',
          items: [
            'Складна ієрархія: Потрібно візуалізувати багаторівневе дерево. У поточній демо-версії — 19 підрозділів та 56+ співробітників, але архітектура розрахована на необмежену кількість рівнів та вузлів при підключенні до реального API.',
            'Різновисотні вузли: Картки підрозділів мають різну висоту (залежно від кількості співробітників), і стандартний алгоритм розміщення (Dagre) не зберігав рівне вирівнювання рядів.',
            'Великі списки: Списки співробітників у картках могли бути дуже довгими, що перевантажувало інтерфейс.',
            'Пошук по прихованих даних: Пошук мав працювати по всьому довіднику, навіть якщо співробітник ще не завантажений у видимій частині картки.',
            'Дублювання керівників: Керівники відображалися окремо від команди, але мали залишатися доступними для пошуку.',
          ],
        },
        solution: {
          title: 'Рішення',
          items: [
            'Інтерактивний граф: Використано React Flow для рендерингу та Dagre для розрахунку позицій.',
            'Кастомне вирівнювання вузлів: Після Dagre додано власний алгоритм вирівнювання вертикальних координат по рівнях. Висота рядка розраховується за найвищим вузлом на рівні, що зберігає горизонтальні ряди навіть при різній кількості співробітників.',
            'Порційне завантаження: Списки співробітників у картках підвантажуються порціями по 5 записів, що зменшує візуальне навантаження.',
            'Розумний пошук: Пошук працює по повному довіднику. Перед фокусуванням на результаті розкриваються приховані частини списку, потім розкриваються предки відділу, і камера наближає потрібний вузол.',
            'Окреме відображення керівників: Керівники виділені в картці окремо від команди, але залишаються частиною загального довідника для пошуку.',
            'Розумні лічильники: Керівники та співробітники враховуються роздільно, з коректними українськими формами слів (наприклад, «1 співробітник», «2 співробітники»).',
            'Початковий фокус: Замість автоматичного зменшення всього дерева до мініатюри, початковий вид фокусується біля кореня. Для огляду всієї структури є окрема команда «Вписати в екран».',
            'Збереження стану: Розкриті гілки зберігаються в sessionStorage на час сесії.',
          ],
        },
        architecture: [
          {
            theme: 'Вирівнювання різновисотних вузлів',
            challenge: 'Вузли різної висоти ламають вирівнювання рядів.',
            solution: 'Кастомний алгоритм вирівнювання по рівнях з урахуванням найвищого вузла.',
          },
          {
            theme: 'Довгі списки співробітників',
            challenge: 'Довгі списки співробітників перевантажують інтерфейс.',
            solution: 'Порційне завантаження по 5 записів.',
          },
          {
            theme: 'Пошук по прихованих даних',
            challenge: 'Пошук має працювати по прихованих даних.',
            solution: 'Пошук по повному довіднику з розкриттям прихованих частин перед фокусуванням.',
          },
          {
            theme: 'Керівники та команда',
            challenge: 'Керівники дублюються в списку.',
            solution: 'Окреме відображення керівників зі збереженням їх у загальному довіднику.',
          },
          {
            theme: 'Читабельність дерева',
            challenge: 'Дерево не читається одразу.',
            solution: 'Початковий фокус біля кореня + команда «Вписати в екран».',
          },
        ],
        features: {
          title: 'Ключові модулі',
          items: [
            'Інтерактивна схема: Розкриття/згортання відділів, переміщення, масштабування, вписування в екран, міні-карта.',
            'Картки підрозділів: Відображення структури, лічильників, списку співробітників (порційно), статусних індикаторів.',
            'Пошук: Пошук по підрозділах та співробітниках з підсвічуванням, розкриттям предків та фокусуванням камери.',
            'Картка співробітника: Детальний екран з можливістю повернутися до вузла на схемі.',
            'Візуальна частина: Світлий фон, контрастні картки, єдиний акцент, ініціали замість фото.',
          ],
        },
        results: {
          title: 'Результати',
          items: [
            'Читабельна та інтерактивна візуалізація складної організаційної структури.',
            'Збереження рівного вирівнювання рядів навіть при різновисотних вузлах.',
            'Швидкий пошук по всьому довіднику з коректним фокусуванням на результатах.',
            'Компактний інтерфейс завдяки порційному завантаженню списків.',
            'Архітектура готова до масштабування: необмежена кількість підрозділів та співробітників при інтеграції з реальним API.',
            'Обмеження: Наразі це frontend-прототип на мокових даних. Для реального запуску потрібні API-адаптер, серверний пошук та авторизація.',
          ],
        },
        stack: ['React', 'TypeScript', 'Vite', 'React Flow', 'Dagre', 'Tailwind CSS', 'Lucide'],
      },
      en: {
        stats: [
          { value: '19', label: 'departments in the demo (unlimited architecture)' },
          { value: '5', label: 'items per batch (render optimization)' },
          { value: '100%', label: 'search coverage (including hidden data)' },
        ],
        longDescription:
          "OrgChart is a frontend app for interactively exploring a company's multi-level organizational structure. The department tree is rendered with React Flow using custom level alignment, directory-wide search, employee profile cards, and sessionStorage persistence for expanded branches. The demo runs on mock data and is ready for a real API integration.",
        challenge: {
          title: 'Challenge',
          items: [
            'Complex hierarchy: a multi-level tree had to be visualized. The current demo has 19 departments and 56+ employees, but the architecture supports unlimited levels and nodes when connected to a real API.',
            'Uneven node heights: department cards have different heights (depending on employee count), and the default Dagre layout did not keep rows aligned.',
            'Large lists: employee lists inside cards could get very long and overload the interface.',
            'Search over hidden data: search had to cover the whole directory even when an employee was not loaded in the visible part of a card.',
            'Duplicate managers: managers were displayed separately from the team but still had to remain searchable.',
          ],
        },
        solution: {
          title: 'Solution',
          items: [
            'Interactive graph: React Flow handles rendering and Dagre calculates positions.',
            'Custom node alignment: after Dagre, a custom algorithm aligns vertical coordinates by level. Row height is based on the tallest node on that level, keeping rows straight even with different employee counts.',
            'Progressive loading: employee lists inside cards load in batches of 5, reducing visual load.',
            'Smart search: search covers the full directory. Before focusing a result, hidden list items are revealed, department ancestors are expanded, and the camera zooms to the target node.',
            'Separate manager display: managers are highlighted separately from the team inside the card but remain part of the global searchable directory.',
            'Smart counters: managers and employees are counted separately with correct Ukrainian plural forms (e.g. «1 співробітник», «2 співробітники»).',
            'Initial focus: instead of zooming out the entire tree to a thumbnail, the initial view focuses near the root. A separate "Fit to screen" command shows the full structure.',
            'State persistence: expanded branches are stored in sessionStorage for the session.',
          ],
        },
        architecture: [
          {
            theme: 'Aligning uneven node heights',
            challenge: 'Nodes of different heights break row alignment.',
            solution: 'A custom level-based alignment algorithm that accounts for the tallest node.',
          },
          {
            theme: 'Long employee lists',
            challenge: 'Long employee lists overload the interface.',
            solution: 'Progressive loading in batches of 5.',
          },
          {
            theme: 'Search over hidden data',
            challenge: 'Search must work over hidden data.',
            solution: 'Directory-wide search that reveals hidden parts before focusing.',
          },
          {
            theme: 'Managers and team',
            challenge: 'Managers are duplicated in the list.',
            solution: 'Show managers separately while keeping them in the global directory.',
          },
          {
            theme: 'Tree readability',
            challenge: 'The tree is not readable at first glance.',
            solution: 'Initial focus near the root + a "Fit to screen" command.',
          },
        ],
        features: {
          title: 'Key Features',
          items: [
            'Interactive chart: expand/collapse departments, pan, zoom, fit to screen, and minimap.',
            'Department cards: structure, counters, employee lists (batched), and status indicators.',
            'Search: departments and employees with highlighting, ancestor expansion, and camera focus.',
            'Employee card: detailed view with a path back to the node on the chart.',
            'Visual design: light background, high-contrast cards, a single accent, and initials instead of photos.',
          ],
        },
        results: {
          title: 'Results',
          items: [
            'A readable and interactive visualization of a complex organizational structure.',
            'Straight row alignment is preserved even with uneven node heights.',
            'Fast directory-wide search with accurate focus on results.',
            'A compact interface thanks to batched list loading.',
            'Scalable architecture: unlimited departments and employees when integrated with a real API.',
            'Honest limitation: this is currently a frontend prototype on mock data. A real launch requires an API adapter, server-side search, and authorization.',
          ],
        },
        stack: ['React', 'TypeScript', 'Vite', 'React Flow', 'Dagre', 'Tailwind CSS', 'Lucide'],
      },
    },
  },
  {
    id: 'manufacturing-packing',
    number: '04',
    size: 'standard',
    accent: 'emerald',
    stack: ['React', 'TypeScript', 'Web Serial API', 'Media Devices API'],
    gallery: [
      '/projects/manufacturing-packing/slide-1.png',
      '/projects/manufacturing-packing/slide-2.png',
      '/projects/manufacturing-packing/slide-3.png',
      '/projects/manufacturing-packing/slide-4.png',
    ],
    details: {
      uk: [
        'Пряма робота з електронними вагами через Web Serial API (USB/COM, парсинг протоколу, перевірка BCC).',
        'Сканування QR-кодів через вебкамеру (Media Devices API) з fallback на ручне введення.',
        'Автоматизація друку етикеток (генерація CSV для NiceLabel).',
        'Протокольний симулятор ваг (MockSerialPort) для розробки та QA.',
      ],
      en: [
        'Direct work with electronic scales via Web Serial API (USB/COM, protocol parsing, BCC validation).',
        'QR code scanning via webcam (Media Devices API) with manual-entry fallback.',
        'Automated label printing (CSV generation for NiceLabel).',
        'Scale protocol simulator (MockSerialPort) for development and QA.',
      ],
    },
    caseStudy: {
      uk: {
        stats: [
          { value: '0', label: 'перемикань між програмами' },
          { value: '1', label: 'наскрізний процес' },
          { value: '2', label: 'симулятори ваг' },
        ],
        longDescription:
          'Виробничий веб-застосунок для операторів, який поєднує ідентифікацію виробу за QR-кодом, отримання виробничих даних, роботу з електронними вагами через Web Serial API та підготовку CSV-етикетки до друку. Система підтримує ручний fallback для камери й ваг, а симулятори дозволяють тестувати обладнання без фізичного доступу.',
        challenge: {
          title: 'Проблема',
          items: [
            "Роз'єднані процеси: Оператору потрібно було вручну переносити дані з ваг у систему, шукати виріб за кодом та формувати етикетку в окремій програмі.",
            'Залежність від обладнання: Робота з фізичними вагами через браузер вимагала стабільного зчитування потоку даних (байти, а не готові числа).',
            'Збої периферії: Камера або ваги могли бути недоступні, що зупиняло весь робочий процес.',
            'Формат даних: Backend повертав складні DTO, які не підходили для прямого відображення в UI.',
            'Відсутність обладнання на етапі розробки: Не було фізичних ваг для тестування.',
          ],
        },
        solution: {
          title: 'Рішення',
          items: [
            'Пряма інтеграція з вагами: Використано Web Serial API для підключення ваг через USB/COM-порт. Реалізовано буферизацію байтів, пошук меж пакета, витяг флагу стабільності та значення ваги.',
            'QR-сканування: Читання QR-кодів камерою через Media Devices API з можливістю ручного введення коду як fallback.',
            'Ручний режим: Якщо ваги або камера недоступні, оператор може ввести вагу або код вручну, не зупиняючи процес.',
            'Симулятори для розробки: Створено два типи симуляторів: простий (плавна зміна значення) та протокольний (передача даних через потік, схожий на послідовний порт).',
            'Розділення API та UI: Створено mapper (map-production.ts), який перетворює backend DTO у зручну UI-модель.',
            'Формування CSV на backend: Клієнт відправляє параметри зважування, а backend повертає готову CSV-етикетку. Frontend лише зберігає файл через системний діалог або стандартне скачування.',
            'Обробка помилок: Централізований Axios-клієнт з оновленням токена та React Query для кешування, повторних спроб та обробки помилок.',
          ],
        },
        architecture: [
          {
            theme: 'Фізичні ваги в браузері',
            challenge: 'Потрібно працювати з фізичними вагами через браузер.',
            solution: 'Web Serial API та окремі шари читання порту і розбору протоколу.',
          },
          {
            theme: 'Часткові пакети даних',
            challenge: 'Потік даних може приходити частинами.',
            solution: 'Буферизація байтів та виділення повного пакета за керуючими маркерами.',
          },
          {
            theme: 'Нестабільна вага',
            challenge: 'Вага може бути нестабільною.',
            solution: 'Використання статусу стабільності від ваг та блокування відправки, поки значення не готове.',
          },
          {
            theme: 'Збої периферії',
            challenge: 'Ваги або камера можуть бути недоступні.',
            solution: 'Ручний ввід зберігає можливість продовжити робочий процес.',
          },
          {
            theme: 'Розробка без обладнання',
            challenge: 'Розробка залежить від наявності обладнання.',
            solution: 'Симулятори дозволяють тестувати сценарії без реальних ваг.',
          },
          {
            theme: 'DTO та UI-модель',
            challenge: 'Формат відповіді API не підходить для UI.',
            solution: 'Окремий mapper перетворює backend DTO в UI-модель.',
          },
        ],
        features: {
          title: 'Ключові модулі',
          items: [
            'Авторизація: Перевірка ролі, оновлення access token, вихід після періоду бездіяльності.',
            'Сканування виробів: QR-код камерою + ручний ввід. Завантаження даних виробу з API.',
            'Робочий екран зважування: Відображення виробничих та технічних характеристик, вимірювань та коментарів.',
            "Інтеграція з вагами: Підключення через Web Serial API, статус з'єднання, автоматичне зважування.",
            'Ручний режим: Введення ваги вручну, якщо ваги недоступні.',
            'Передача на друк: Збереження ваги та напруги на backend, отримання CSV-етикетки.',
            "Зворотний зв'язок: Статуси підключення, завантаження, відправки, повідомлення про помилки.",
            'Локалізація: Український словник для всіх текстів.',
          ],
        },
        results: {
          title: 'Результати',
          items: [
            'Єдиний робочий процес: від сканування до друку етикетки без перемикання між програмами.',
            'Стійкість до збоїв: ручний режим дозволяє продовжити роботу при відмові камери або ваг.',
            'Можливість розробки без обладнання: симулятори дозволили протестувати всі сценарії до підключення реальних ваг.',
            'Чітке розділення відповідальності: backend формує етикетку, frontend — доставляє файл.',
            'Документація для операторів: створено покрокову інструкцію з налаштування ваг (режим Pr=0) та підключення через USB-перехідник.',
          ],
        },
        stack: [
          'React',
          'TypeScript',
          'Vite',
          'React Router',
          'TanStack Query',
          'Axios',
          'React Hook Form + Zod',
          'Tailwind CSS + shadcn/Radix',
          'i18next',
          'Web Serial API',
          'Media Devices API',
        ],
      },
      en: {
        stats: [
          { value: '1', label: 'end-to-end workflow' },
          { value: '2', label: 'scale simulators' },
          { value: '0', label: 'app switches' },
        ],
        longDescription:
          'A production web app for operators that combines QR-based product identification, production data retrieval, weighing with electronic scales via Web Serial API, and CSV label preparation for printing. The system supports manual fallbacks for the camera and scales, while simulators allow hardware testing without physical access.',
        challenge: {
          title: 'Challenge',
          items: [
            'Fragmented processes: operators manually copied scale readings into the system, looked up products by code, and created labels in a separate app.',
            'Hardware dependency: working with physical scales in the browser required stable reading of the data stream (raw bytes rather than ready-made numbers).',
            'Peripheral failures: the camera or scales could be unavailable, stopping the entire workflow.',
            'Data format: the backend returned complex DTOs that were not suitable for direct UI rendering.',
            'No hardware during development: there were no physical scales available for testing.',
          ],
        },
        solution: {
          title: 'Solution',
          items: [
            'Direct scale integration: used Web Serial API to connect scales via USB/COM, with byte buffering, packet boundary detection, and extraction of the stability flag and weight value.',
            'QR scanning: camera-based QR reading through Media Devices API with manual code entry as a fallback.',
            'Manual mode: if scales or the camera are unavailable, the operator can enter weight or code manually without stopping the process.',
            'Development simulators: built two simulator types — a simple one (smooth value changes) and a protocol one (streaming data similar to a serial port).',
            'API/UI separation: created a mapper (map-production.ts) that converts backend DTOs into a convenient UI model.',
            'Backend CSV generation: the client sends weighing parameters and the backend returns a ready CSV label. The frontend only saves the file through the system dialog or a standard download.',
            'Error handling: a centralized Axios client with token refresh plus React Query for caching, retries, and error handling.',
          ],
        },
        architecture: [
          {
            theme: 'Browser-based scales',
            challenge: 'Physical scales had to be used through the browser.',
            solution: 'Web Serial API with separate layers for port reading and protocol parsing.',
          },
          {
            theme: 'Partial data packets',
            challenge: 'The data stream could arrive in fragments.',
            solution: 'Byte buffering and full-packet extraction using control markers.',
          },
          {
            theme: 'Unstable weight',
            challenge: 'Weight readings could be unstable.',
            solution: 'Use the stability status from the scales and block submission until the value is ready.',
          },
          {
            theme: 'Peripheral failures',
            challenge: 'Scales or the camera could be unavailable.',
            solution: 'Manual input keeps the workflow moving.',
          },
          {
            theme: 'Development without hardware',
            challenge: 'Development depended on hardware availability.',
            solution: 'Simulators allow scenario testing without real scales.',
          },
          {
            theme: 'DTO and UI model',
            challenge: 'The API response format did not fit the UI.',
            solution: 'A dedicated mapper converts backend DTOs into the UI model.',
          },
        ],
        features: {
          title: 'Key Features',
          items: [
            'Authorization: role checks, access token refresh, and sign-out after inactivity.',
            'Product scanning: camera QR code + manual entry. Product data loading from the API.',
            'Weighing workspace: production and technical characteristics, measurements, and comments.',
            'Scale integration: Web Serial API connection, connection status, and automatic weighing.',
            'Manual mode: manual weight entry when scales are unavailable.',
            'Print handoff: save weight and voltage to the backend and receive a CSV label.',
            'Feedback: connection, loading, submission statuses, and error messages.',
            'Localization: Ukrainian dictionary for all texts.',
          ],
        },
        results: {
          title: 'Results',
          items: [
            'One workflow: from scanning to label printing without switching apps.',
            'Failure resilience: manual mode keeps work going when the camera or scales fail.',
            'Hardware-free development: simulators allowed all scenarios to be tested before connecting real scales.',
            'Clear responsibility split: the backend generates the label, the frontend delivers the file.',
            'Operator documentation: a step-by-step guide for scale setup (Pr=0 mode) and USB adapter connection.',
          ],
        },
        stack: [
          'React',
          'TypeScript',
          'Vite',
          'React Router',
          'TanStack Query',
          'Axios',
          'React Hook Form + Zod',
          'Tailwind CSS + shadcn/Radix',
          'i18next',
          'Web Serial API',
          'Media Devices API',
        ],
      },
    },
  },
  {
    id: 'b2b-marketplace',
    number: '05',
    size: 'wide',
    accent: 'amber',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Prisma', 'PostgreSQL', 'Auth.js v5'],
    gallery: [
      '/projects/b2b-marketplace/01-home.png',
      '/projects/b2b-marketplace/02-catalogue.png',
      '/projects/b2b-marketplace/03-buyer-dashboard.png',
      '/projects/b2b-marketplace/04-buyer-profile.png',
      '/projects/b2b-marketplace/05-seller-dashboard.png',
      '/projects/b2b-marketplace/06-seller-assets.png',
      '/projects/b2b-marketplace/07-manager-dashboard.png',
      '/projects/b2b-marketplace/08-manager-users.png',
    ],
    details: {
      uk: [
        'Модель прихованих контактів на рівні даних.',
        'Type-safe server actions, єдиний REST-ендпоінт з валідацією Zod.',
        'Auth.js v5 з перечитуванням бази на кожен запит та requireRole-гейтом.',
        'AI-пошук (OpenAI: суворий JSON, валідація Zod, keyword fallback з rate limiting).',
        'Vitest-тести проти реальної бази даних.',
      ],
      en: [
        'Hidden-contact model enforced at the data layer.',
        'Type-safe server actions and a single REST endpoint with Zod validation.',
        'Auth.js v5 with database re-reads on every request and a requireRole gate.',
        'AI search (OpenAI with strict JSON, Zod validation, and keyword fallback with rate limiting).',
        'Vitest tests against a real database.',
      ],
    },
    caseStudy: {
      uk: {
        stats: [
          { value: '3', label: 'ролі' },
          { value: '191', label: 'Vitest-тест' },
          { value: '10/хв', label: 'ліміт AI-пошуку' },
        ],
        longDescription:
          'N5Deal — тристоронній B2B-маркетплейс для торгівлі ліцензованими фінансовими активами (EMI, PI, MiCA/CASP, VASP). Покупці, продавці та менеджери працюють у єдиному середовищі з role-based доступом, анонімними inquiry, AI-пошуком із fallback та append-only аудитом модераційних дій.',
        challenge: {
          title: 'Проблема',
          items: [
            'Складна рольова модель: Потрібно було реалізувати різні сценарії для покупця, продавця та менеджера з різними правами доступу.',
            'Приховані контакти: Покупці та продавці мають обмінюватися запитами (inquiries), не розкриваючи один одному email або телефони.',
            'Безпека на рівні даних: Заблокований користувач не повинен мати доступ, навіть якщо він має валідний JWT-токен.',
            'AI-пошук з відмовостійкістю: Потрібно було додати natural-language пошук, але зробити його безпечним (без довіри до LLM) та стійким до збоїв.',
            'Аудит дій: Всі модераційні дії менеджерів мають бути зафіксовані в незмінному журналі.',
          ],
        },
        solution: {
          title: 'Рішення',
          items: [
            'Ролева авторизація (RBAC): Auth.js v5 з JWT-сесіями. Роль та статус зберігаються в токені, але перед кожним захищеним запитом додатково перечитуються з бази (через guards.ts). Це забезпечує миттєвий доступ для заблокованих акаунтів.',
            'Захист у глибину: Перевірка прав відбувається на рівні middleware, layouts, server actions та репозиторіїв.',
            'Механізм "Blind Contact": Замість розкриття контактів використовується сутність Inquiry, яка дозволяє обом сторонам спілкуватися, не бачачи приватних даних. Репозиторій повертає лише безпечний UserSummary (ім\'я, компанія).',
            'AI Smart Search: LLM (OpenAI) перетворює запит природною мовою в структуровані фільтри (JSON). Результат проходить сувору Zod-валідацію. Якщо LLM недоступний або повертає невалідний JSON — використовується звичайний keyword search.',
            'Graceful Degradation: Без ключа OpenAI пошук продовжує працювати як текстовий. Є rate limiting (10 запитів/хв), timeout та захист від невалідних enum-значень.',
            'Audit Trail: Всі модераційні дії записуються в append-only лог з попереднім та наступним станом, ID цілі та таймстампом.',
            'Soft Delete: Статус REMOVED не видаляє запис з бази, а зберігає його для історії та можливості відновлення.',
          ],
        },
        architecture: [
          {
            theme: 'Ролі та права',
            challenge: 'Різні ролі потребують різних прав.',
            solution: 'RBAC на рівні middleware, layouts, server actions та репозиторіїв.',
          },
          {
            theme: 'Приховані контакти',
            challenge: 'Потрібно приховати контакти.',
            solution: 'Модель Inquiry з безпечним UserSummary (без email/телефону).',
          },
          {
            theme: 'Стійкий AI-пошук',
            challenge: 'LLM може повернути невалідний JSON.',
            solution: 'Сувора Zod-валідація, timeout, fallback на keyword search.',
          },
          {
            theme: 'Безпека JWT-сесій',
            challenge: 'Заблокований користувач може мати валідний JWT.',
            solution: 'Перечитування статусу з бази перед кожним захищеним запитом.',
          },
          {
            theme: 'Прозора модерація',
            challenge: 'Модерація має бути прозорою.',
            solution: 'Append-only audit log із фіксацією попереднього та наступного стану.',
          },
        ],
        features: {
          title: 'Ключові модулі',
          items: [
            'Гість: Перегляд статистики, пошук та фільтрація активів (за типом ліцензії, юрисдикцією, бюджетом), сортування, пагінація, natural-language пошук, перемикання UK/EN.',
            'Покупець: Dashboard, профіль пошуку (юрисдикції, ліцензії, бюджет), список підходящих активів, відправка inquiry, історія звернень.',
            'Продавець: Dashboard, створення/редагування оголошень, публікація, пауза, видалення, відновлення. Перегляд вхідних inquiry, пошук покупців.',
            'Менеджер: Загальна статистика, матриця користувачів та оголошень, блокування/відновлення користувачів, модерація оголошень, захист manager-акаунтів, audit log.',
            'Двоязичність: Англійська без префікса, українська під /uk/.... Використовується власна i18n-система без runtime-бібліотек.',
          ],
        },
        results: {
          title: 'Результати',
          items: [
            'Повноцінна тристороння платформа з чітким розподілом ролей.',
            'Безпека на рівні даних: контакти не розкриваються, паролі не повертаються.',
            'Миттєве блокування доступу для заблокованих акаунтів, навіть з валідним JWT.',
            'Стійкий AI-пошук, який не ламає роботу сайту при збоях.',
            '191 тест (Vitest) для перевірки фільтрації, валідації, роботи AI та ролей.',
            'Виявлено та виправлено production-баг із secure cookie на Vercel (використання __Secure-authjs.session-token).',
          ],
        },
        stack: [
          'Next.js 15 (App Router)',
          'React 19',
          'TypeScript',
          'Prisma ORM',
          'PostgreSQL (Neon)',
          'SQLite (local)',
          'Auth.js v5',
          'Zod',
          'TanStack Query',
          'Vitest',
          'Tailwind CSS',
          'shadcn/ui',
        ],
      },
      en: {
        stats: [
          { value: '3', label: 'roles' },
          { value: '191', label: 'Vitest tests' },
          { value: '10/min', label: 'AI search rate limit' },
        ],
        longDescription:
          'N5Deal is a three-sided B2B marketplace for trading licensed financial assets (EMI, PI, MiCA/CASP, VASP). Buyers, sellers, and managers work in one environment with role-based access, anonymous inquiries, AI search with fallback, and an append-only audit trail for moderation actions.',
        challenge: {
          title: 'Challenge',
          items: [
            'Complex role model: different scenarios had to be implemented for buyers, sellers, and managers with different permissions.',
            "Hidden contacts: buyers and sellers must exchange inquiries without revealing each other's email or phone numbers.",
            'Data-level security: a blocked user must not have access even with a valid JWT token.',
            'Resilient AI search: natural-language search had to be added safely (without trusting the LLM) and remain resilient to failures.',
            'Action auditing: every manager moderation action must be recorded in an immutable log.',
          ],
        },
        solution: {
          title: 'Solution',
          items: [
            'Role-based authorization (RBAC): Auth.js v5 with JWT sessions. Role and status are stored in the token, but are additionally re-read from the database before every protected request (via guards.ts). This immediately revokes access for blocked accounts.',
            'Defense in depth: permissions are checked at the middleware, layout, server action, and repository levels.',
            'Blind Contact mechanism: instead of exposing contacts, the Inquiry entity lets both sides communicate without seeing private data. The repository returns only a safe UserSummary (name, company).',
            'AI Smart Search: an LLM (OpenAI) converts natural-language queries into structured filters (JSON). The result passes strict Zod validation. If the LLM is unavailable or returns invalid JSON, regular keyword search is used.',
            'Graceful degradation: without an OpenAI key, search continues as text search. Includes rate limiting (10 requests/min), timeout, and protection against invalid enum values.',
            'Audit Trail: every moderation action is written to an append-only log with previous and next state, target ID, and timestamp.',
            'Soft Delete: the REMOVED status does not delete the record from the database; it preserves it for history and recovery.',
          ],
        },
        architecture: [
          {
            theme: 'Roles and permissions',
            challenge: 'Different roles require different permissions.',
            solution: 'RBAC at the middleware, layout, server action, and repository levels.',
          },
          {
            theme: 'Hidden contacts',
            challenge: 'Contacts must remain private.',
            solution: 'Inquiry model with a safe UserSummary (no email/phone).',
          },
          {
            theme: 'Resilient AI search',
            challenge: 'The LLM can return invalid JSON.',
            solution: 'Strict Zod validation, timeout, and keyword search fallback.',
          },
          {
            theme: 'JWT session security',
            challenge: 'A blocked user may still have a valid JWT.',
            solution: 'Re-read status from the database before every protected request.',
          },
          {
            theme: 'Transparent moderation',
            challenge: 'Moderation must be transparent.',
            solution: 'Append-only audit log recording previous and next state.',
          },
        ],
        features: {
          title: 'Key Features',
          items: [
            'Guest: statistics overview, asset search and filtering (by license type, jurisdiction, budget), sorting, pagination, natural-language search, and UK/EN switching.',
            'Buyer: dashboard, search profile (jurisdictions, licenses, budget), matching assets, inquiry submission, and request history.',
            'Seller: dashboard, listing creation/editing, publishing, pausing, deleting, and restoring. View incoming inquiries and search for buyers.',
            'Manager: overall statistics, user and listing matrix, user blocking/restoration, listing moderation, manager-account protection, and audit log.',
            'Bilingual UI: English without a prefix, Ukrainian under /uk/..., powered by a custom i18n system without runtime libraries.',
          ],
        },
        results: {
          title: 'Results',
          items: [
            'A complete three-sided platform with clear role separation.',
            'Data-level security: contacts are never exposed and passwords are never returned.',
            'Immediate access revocation for blocked accounts, even with a valid JWT.',
            'Resilient AI search that does not break the site during failures.',
            '191 Vitest tests covering filtering, validation, AI behavior, and roles.',
            'Found and fixed a production bug with secure cookies on Vercel (the __Secure-authjs.session-token prefix).',
          ],
        },
        stack: [
          'Next.js 15 (App Router)',
          'React 19',
          'TypeScript',
          'Prisma ORM',
          'PostgreSQL (Neon)',
          'SQLite (local)',
          'Auth.js v5',
          'Zod',
          'TanStack Query',
          'Vitest',
          'Tailwind CSS',
          'shadcn/ui',
        ],
      },
    },
  },
  {
    id: 'travel-budget-planner',
    number: '06',
    size: 'standard',
    accent: 'rose',
    stack: ['Next.js', 'TypeScript', 'Redux Toolkit', 'Node.js', 'MongoDB', 'i18next', 'Vercel'],
    gallery: [],
    details: {
      uk: [
        'Розрахунок бюджету за категоріями та миттєвий підсумок (розміщення, транспорт, страхування, дорожні збори, харчування, активності).',
        'Динамічні списки й керування позиціями (додавання кількох позицій, налаштування параметрів, поділ та видалення).',
        'Вбудований калькулятор витрат палива (відстань, витрата на 100 км, ціна, кількість людей).',
        'Сценарії для гостей (без реєстрації) та авторизованих користувачів.',
        'Повний цикл: Next.js + TypeScript, Redux Toolkit, MongoDB, деплой на Vercel.',
      ],
      en: [
        'Category-based budget calculation with an instant total (accommodation, transport, insurance, road tolls, food, activities).',
        'Dynamic lists and item management (multiple items, parameter editing, splitting, and deletion).',
        'Built-in fuel cost calculator (distance, consumption per 100 km, price, number of people).',
        'Guest (no sign-up) and authenticated user flows.',
        'Full delivery: Next.js + TypeScript, Redux Toolkit, MongoDB, deployed on Vercel.',
      ],
    },
    caseStudy: {
      uk: {
        stats: [
          { value: '2', label: 'режими роботи' },
          { value: '7', label: 'категорій витрат' },
          { value: '1', label: 'калькулятор пального' },
        ],
        challenge: {
          title: 'Проблема',
          items: [
            'Користувачам потрібно було швидко порахувати вартість поїздки за категоріями без реєстрації.',
            'Водіям було складно оцінити витрати на пальне під час планування поїздки.',
            'Гості хотіли миттєвий розрахунок, а авторизовані користувачі — збереження поїздок.',
            'Потрібна була підтримка кількох мов і надійний хостинг.',
          ],
        },
        solution: {
          title: 'Рішення',
          items: [
            'Створено інтерактивний калькулятор з динамічними списками та миттєвим перерахунком загальної суми.',
            'Вбудовано модальне вікно розрахунку пального з автоматичним розподілом витрат.',
            'Реалізовано гостьовий режим і авторизований режим зі збереженням у MongoDB.',
            'Інтегровано i18next, клієнт-серверну логіку на Next.js + TypeScript та деплой на Vercel.',
          ],
        },
        architecture: [
          {
            theme: 'Складність розрахунків',
            challenge:
              'Користувачам потрібно було швидко порахувати вартість поїздки за різними категоріями (житло, транспорт, страхування, харчування) без реєстрації.',
            solution:
              'Створено інтерактивний калькулятор з динамічними списками та миттєвим перерахунком загальної суми в реальному часі.',
          },
          {
            theme: 'Калькулятор пального',
            challenge: 'Водіям було складно оцінити витрати на пальне під час планування поїздки.',
            solution:
              'Вбудовано модальне вікно розрахунку пального (відстань, витрата на 100 км, ціна, кількість людей) з автоматичним розподілом витрат.',
          },
          {
            theme: 'Два режими роботи',
            challenge:
              'Гості хотіли миттєвий розрахунок, а авторизовані користувачі — збереження поїздок та облік фактичних витрат.',
            solution:
              'Реалізовано два сценарії: гостьовий режим (швидкий розрахунок без реєстрації) та авторизований (збереження в MongoDB з розрахунковими та фактичними витратами).',
          },
          {
            theme: 'Локалізація та деплой',
            challenge: 'Потрібна підтримка кількох мов та надійний хостинг.',
            solution:
              'Інтегровано i18next для перемикання мов, клієнт-серверна логіка на Next.js + TypeScript, деплой на Vercel.',
          },
        ],
        features: {
          title: 'Ключові можливості',
          items: [
            'Розрахунок бюджету за категоріями з миттєвим підсумком.',
            'Динамічні списки позицій: додавання, редагування, поділ і видалення.',
            'Калькулятор пального з розподілом витрат між людьми.',
            'Гостьовий режим без реєстрації та авторизований режим зі збереженням поїздок.',
            'Локалізація через i18next і деплой на Vercel.',
          ],
        },
        results: {
          title: 'Результати',
          items: [
            'Користувачі миттєво отримують повну вартість поїздки без реєстрації.',
            'Водії одразу бачать витрати на пальне та суму на людину.',
            'Авторизовані користувачі зберігають поїздки та порівнюють розрахункові й фактичні витрати.',
            'Застосунок підтримує кілька мов і стабільно працює на Vercel.',
          ],
        },
        stack: ['Next.js', 'TypeScript', 'Redux Toolkit', 'Node.js', 'MongoDB', 'i18next', 'Vercel'],
      },
      en: {
        stats: [
          { value: '2', label: 'working modes' },
          { value: '7', label: 'expense categories' },
          { value: '1', label: 'fuel calculator' },
        ],
        challenge: {
          title: 'Challenge',
          items: [
            'Users needed a fast trip cost estimate by category without signing up.',
            'Drivers struggled to estimate fuel costs while planning a trip.',
            'Guests wanted instant calculations, while authenticated users wanted saved trips.',
            'The app needed multilingual support and reliable hosting.',
          ],
        },
        solution: {
          title: 'Solution',
          items: [
            'Built an interactive calculator with dynamic lists and instant total recalculation.',
            'Embedded a fuel cost modal with automatic expense splitting.',
            'Implemented guest and authenticated modes with MongoDB persistence.',
            'Integrated i18next, Next.js + TypeScript client-server logic, and Vercel deployment.',
          ],
        },
        architecture: [
          {
            theme: 'Calculation complexity',
            challenge:
              'Users needed a fast trip cost estimate by category (accommodation, transport, insurance, food) without signing up.',
            solution: 'Built an interactive calculator with dynamic lists and real-time total recalculation.',
          },
          {
            theme: 'Fuel calculator',
            challenge: 'Drivers struggled to estimate fuel costs while planning a trip.',
            solution:
              'Embedded a fuel cost modal (distance, consumption per 100 km, price, number of people) with automatic expense splitting.',
          },
          {
            theme: 'Two working modes',
            challenge:
              'Guests wanted instant calculations, while authenticated users wanted saved trips and actual expense tracking.',
            solution:
              'Implemented two flows: guest mode (fast calculation without sign-up) and authenticated mode (MongoDB storage with planned and actual expenses).',
          },
          {
            theme: 'Localization and deployment',
            challenge: 'The app needed multiple languages and reliable hosting.',
            solution:
              'Integrated i18next for language switching, Next.js + TypeScript client-server logic, and deployed on Vercel.',
          },
        ],
        features: {
          title: 'Key Features',
          items: [
            'Category-based budget calculation with an instant total.',
            'Dynamic item lists: add, edit, split, and delete.',
            'Fuel calculator with expense splitting between people.',
            'Guest mode without sign-up and authenticated mode with saved trips.',
            'i18next localization and Vercel deployment.',
          ],
        },
        results: {
          title: 'Results',
          items: [
            'Users get the full trip cost instantly without registration.',
            'Drivers immediately see fuel costs and the per-person amount.',
            'Authenticated users save trips and compare planned versus actual expenses.',
            'The app supports multiple languages and runs reliably on Vercel.',
          ],
        },
        stack: ['Next.js', 'TypeScript', 'Redux Toolkit', 'Node.js', 'MongoDB', 'i18next', 'Vercel'],
      },
    },
  },
];
