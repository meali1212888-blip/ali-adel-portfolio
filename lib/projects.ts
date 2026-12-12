/**
 * المشروعين اللي في الفولدرات. نفس المصدر بيستخدمه الفرونت (server component)
 * وGET /api/projects، عشان البيانات تفضل في مكان واحد.
 */

export type ProjectKind = "watches" | "car";

export type Project = {
  slug: ProjectKind;
  kind: ProjectKind;
  title: string;
  description: string;
  href: string;
  image: string;
};

export const projects: Project[] = [
  {
    slug: "watches",
    kind: "watches",
    title: "موقع الساعات",
    description: "عرض الساعات وتفاصيلها",
    href: "https://ali-adel-watches.surge.sh",
    image: "/projects/watches.webp",
  },
  {
    slug: "car",
    kind: "car",
    title: "موقع العربية",
    description: "تصميم موقع لبورشه 911 GT3 RS",
    href: "https://ali-adel-gt3rs.surge.sh",
    image: "/projects/car.webp",
  },
];

export function projectByKind(kind: string): Project | undefined {
  return projects.find((p) => p.kind === kind);
}
