export type SocialId = "linkedin" | "github" | "telegram";

export const contact = {
  name: "Тюрне Вікторія",
  email: "tiurne@ukr.net",
};

export const socialLinks: { id: SocialId; href: string }[] = [
  {
    id: "linkedin",
    href: "https://www.linkedin.com/in/viktoriya-tiurne-558716263/",
  },
  { id: "github", href: "https://github.com/vikatiurne" },
  { id: "telegram", href: "https://t.me/tiurne" },
];
