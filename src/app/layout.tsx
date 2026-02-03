import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Test App",
  description: "Next.js + Tailwind test setup",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
