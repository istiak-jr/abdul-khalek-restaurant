import type { Metadata } from "next";
import { Hind_Siliguri, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
const bengali = Hind_Siliguri({ subsets: ["bengali","latin"], variable: "--font-hind-siliguri", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
export const metadata: Metadata = { title: "আব্দুল খালেক ফুচকা বাড়ি | চটপটি, ফুচকা ও মজাদার খাবার", description: "তাজের মোড়, হকার্স মার্কেট, নওগাঁয় আব্দুল খালেক চটপটি ফুচকা রেস্টুরেন্ট। মেনু দেখুন এবং অর্ডার করতে যোগাযোগ করুন।", openGraph: { title: "আব্দুল খালেক ফুচকা বাড়ি", description: "স্বাদের ভিন্নতা, পরিবেশের অনন্যতা!", type: "website", locale: "bn_BD" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="bn"><body className={bengali.variable + " " + inter.variable + " font-sans antialiased"}><SiteHeader /><main>{children}</main><SiteFooter /></body></html>; }