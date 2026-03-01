import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Date Display", description: "Shows today date" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="zh-CN"><body>{children}</body></html>);
}
