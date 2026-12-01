# Задача 01: Ініціалізація проєкту, i18n та Hero-секція

## Мета
Ініціалізувати Next.js, налаштувати мультиязичність (UK/EN), підключити анімації та створити Hero-секцію з ефектом "ВАУ".

## Кроки
1. Ініціалізувати Next.js (App Router, TypeScript, Tailwind).
2. Встановити залежності: `framer-motion`, `lenis`, `lucide-react`, `clsx`, `tailwind-merge`, `next-intl`.
3. **Налаштувати `next-intl`:**
   - Створити папку `messages/` з файлами `uk.json` та `en.json`.
   - Налаштувати middleware для визначення мови (за замовчуванням `uk`).
   - Оновити структуру папок для підтримки локалей (`app/[locale]/...`).
4. Створити обгортку `SmoothScroll` на базі Lenis та застосувати її в `layout.tsx`.
5. Створити Navbar з перемикачем мов (UK/EN) та ефектом Glassmorphism.
6. Створити Hero-секцію (`src/components/sections/Hero.tsx`):
   - Масивний заголовок (текст береться з `uk.json` / `en.json`).
   - Легкий анімований фон (сітка або orbs).
   - Компонент "Магнітна кнопка" (`src/components/ui/MagneticButton.tsx`) з Framer Motion.
   - CTA-кнопка "View Projects" з магнітним ефектом.