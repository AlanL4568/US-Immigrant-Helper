import type { Metadata } from "next";
import "./globals.css";
import I18nProvider from "@/components/I18nProvider";
import AuthProvider from "@/components/AuthProvider";
import Header from "@/components/Header";
import ChatWidget from "@/components/ChatWidget";

// Metadata for the application
// 应用程序的元数据
export const metadata: Metadata = {
  title: "NC Newcomer Helper",
  description: "A bilingual assistant to help immigrants settle in North Carolina.",
};

// Root Layout Component
// 根布局组件
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <I18nProvider>
          <AuthProvider>
            <Header />
            {children}
            <ChatWidget />
          </AuthProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
