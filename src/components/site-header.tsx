"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { restaurant } from "@/lib/restaurant";
const links = [["হোম","/"],["মেনু","/menu"],["অফার","/offers"],["আমাদের সম্পর্কে","/about"],["যোগাযোগ","/contact"]];
export function SiteHeader() {
 const [open,setOpen]=useState(false);
 return <header className="sticky top-0 z-50 border-b border-forest/10 bg-cream/95 backdrop-blur"><div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
 <Link href="/" onClick={()=>setOpen(false)} className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-forest text-xl text-harvest">✦</span><span className="leading-tight"><span className="block font-bengali text-lg font-bold text-forest">আব্দুল খালেক</span><span className="block text-[10px] font-semibold uppercase tracking-[.18em] text-forest/65">Chotpoti · Fuchka · More</span></span></Link>
 <nav className="hidden items-center gap-8 md:flex">{links.map(([label,href])=><Link key={href} href={href} className="font-bengali text-sm font-semibold text-ink/75 hover:text-forest">{label}</Link>)}</nav>
 <div className="hidden items-center gap-2 md:flex"><a href={"tel:"+restaurant.phone.replaceAll("-","")} aria-label="কল করুন" className="rounded-full p-3 text-forest hover:bg-forest/10"><Phone size={18}/></a><a href={"https://wa.me/"+restaurant.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-bold text-white hover:bg-deepforest"><MessageCircle size={16}/> অর্ডার করুন</a></div>
 <button className="rounded-xl p-2 text-forest md:hidden" onClick={()=>setOpen(!open)} aria-label={open?"মেনু বন্ধ করুন":"মেনু খুলুন"}>{open?<X/>:<Menu/>}</button></div>
 {open&&<nav className="border-t border-forest/10 bg-cream px-4 py-3 md:hidden">{links.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)} className="block rounded-lg px-3 py-3 font-bengali font-semibold text-forest hover:bg-forest/5">{label}</Link>)}<a href={"https://wa.me/"+restaurant.whatsapp} className="mt-2 flex justify-center gap-2 rounded-full bg-forest px-4 py-3 font-bengali font-bold text-white"><MessageCircle size={17}/> WhatsApp-এ অর্ডার</a></nav>}</header>;
}