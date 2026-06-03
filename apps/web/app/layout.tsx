import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "test-loop-1 — Lista de Tareas",
  description: "App de lista de tareas con Next.js, TypeScript y Tailwind.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
