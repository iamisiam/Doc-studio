import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DocStudio",
  description: "A beautiful document writer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}