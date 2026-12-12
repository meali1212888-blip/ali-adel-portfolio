import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "علي عادل",
  description: "بصمّم مواقع لعرض المنتجات بتفاصيل واضحة، وصفحات سهلة في التصفّح.",
  openGraph: {
    title: "علي عادل",
    description: "بصمّم مواقع لعرض المنتجات بتفاصيل واضحة، وصفحات سهلة في التصفّح.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
