"use client";
import { useState } from "react";
import { Globe, Menu, X } from "lucide-react";
import Link from "next/link";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full border-2 border-blue-900 flex items-center justify-center text-orange-500">
            <Globe className="w-5 h-5" />
          </div>
          <span className="text-blue-900 font-semibold tracking-tight uppercase text-sm">LancarCargo</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-500">
          <Link href="#" className="text-blue-900 font-semibold">Home</Link>
          <Link href="#" className="hover:text-blue-900 transition-colors">Tentang</Link>
          <Link href="#" className="hover:text-blue-900 transition-colors">Layanan</Link>
          <Link href="#" className="hover:text-blue-900 transition-colors">Cek Resi</Link>
          <Link href="#" className="hover:text-blue-900 transition-colors">FAQ</Link>
        </nav>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="#" className="text-orange-500 hover:text-orange-600">Login</Link>
          <Link href="#" className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-all">Sign up</Link>
        </div>

        <button className="md:hidden text-slate-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
    </header>
  );
}