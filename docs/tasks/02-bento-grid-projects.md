# Задача 02: Секція проєктів (Bento Grid)

## Мета
Створити візуально приголомшливу сітку проєктів (Bento Grid) з ефектами наведення та анімаціями.

## Кроки
1. Створити типізацію для проєктів у `src/types/index.ts`.
2. Заповнити файл `src/data/projects.ts` даними (використовуй ключі для перекладу, а не сам текст).
3. Додати переклади для проєктів у `messages/uk.json` та `messages/en.json`.
4. Створити секцію `Projects` (`src/components/sections/Projects.tsx`).
5. Реалізувати **Bento Grid** верстку (Tailwind Grid, різні розміри карток).
6. Створити картку проєкту (`src/components/ui/ProjectCard.tsx`):
   - Glassmorphism ефект (`bg-white/5 backdrop-blur-md border border-white/10`).
   - Анімація при наведенні (плавне підняття картки, `scale`).
   - Ефект "прожектора" (радіальний градієнт, що слідує за мишкою) — реалізувати через Client Component та `onMouseMove`.
   - Відображення стеку технологій (badges).
7. Додати анімацію появи карток при скролі (Framer Motion, stagger effect).