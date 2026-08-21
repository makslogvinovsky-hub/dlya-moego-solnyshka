import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = host.startsWith("localhost") ? "http" : "https";
  const imageUrl = `${protocol}://${host}/og.png`;
  const description =
    "Маленький тёплый сайт с милыми котиками, чтобы тебе всегда становилось чуточку лучше.";

  return {
    title: "Для моего солнышка ♡",
    description,
    icons: {
      icon: "/cats/kiss.gif",
      shortcut: "/cats/kiss.gif",
    },
    openGraph: {
      title: "Для моего солнышка ♡",
      description,
      type: "website",
      locale: "ru_RU",
      images: [
        {
          url: imageUrl,
          width: 1731,
          height: 909,
          alt: "Для моего солнышка",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Для моего солнышка ♡",
      description,
      images: [imageUrl],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
