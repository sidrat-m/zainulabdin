import type { Metadata } from "next";
import "../globals.css";
import { LanguageProvider } from "@/store/LanguageContext";

export const metadata: Metadata = {
  title: "Form |Zainul Abdin Farroque",
  description: "Fill the form .",

};

export default function WithoutNavLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans text-stone-900 selection:bg-teal-100 selection:text-teal-900">
        <LanguageProvider>
          <div className="min-h-screen flex flex-col">
            <main className="flex-1">
              {children}
            </main>
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}

