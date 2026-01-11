"use client"; // Wajib karena ada interaksi (state)

import { useState } from "react";
import { Banknote, ShoppingBag } from "lucide-react";

// Data ditaruh di luar komponen agar tidak di-render ulang
const PLATFORMS = ["Alibaba", "1688.com", "Taobao.Com", "Made-In-China.com"];

const TABS = [
  { id: "cargo", label: "Pengiriman Cargo" },
  { id: "jasa", label: "Jasa Titip Trf" },
  { id: "belanja", label: "Belanja Khusus Di China" },
];

export default function Services() {
  // State untuk melacak tab mana yang sedang aktif
  const [activeTab, setActiveTab] = useState("cargo");

  return (
    <section className="bg-gray-50 py-24 relative overflow-hidden">
      {/* Background Watermark */}
      <div className="absolute top-20 left-0 select-none pointer-events-none opacity-[0.03] overflow-hidden w-full text-center">
        <span className="text-[100px] md:text-[150px] font-bold text-slate-900 uppercase whitespace-nowrap leading-none tracking-tighter">
          Layanan Kami
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Sidebar Navigasi Tab */}
          <div className="md:col-span-4 lg:col-span-3">
            <span className="text-xs font-semibold text-orange-500 uppercase tracking-widest mb-4 block">
              Distinctio
            </span>
            <h3 className="text-2xl font-semibold text-blue-950 tracking-tight mb-6">
              Numquam Ipsa Ut
            </h3>
            <p className="text-sm text-slate-500 mb-8">
              Suscipit enim vel voluptates voluptate aperiam.
            </p>

            <div className="space-y-4 border-l-2 border-slate-200">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`block w-full text-left pl-4 py-1 text-sm font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? "text-slate-900 border-l-2 border-slate-900 -ml-[2px]"
                      : "text-slate-400 hover:text-slate-600 border-l-2 border-transparent"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Konten Tab */}
          <div className="md:col-span-8 lg:col-span-9">
            
            {/* 1. Konten Pengiriman Cargo */}
            {activeTab === "cargo" && (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                  {PLATFORMS.map((name) => (
                    <div
                      key={name}
                      className="bg-white p-6 rounded-lg shadow-sm border border-slate-100 flex items-center justify-center h-24 hover:border-orange-500/20 hover:shadow-md transition-all group"
                    >
                      <span className="text-xl font-bold text-slate-800 tracking-tight group-hover:text-orange-500 transition-colors">
                        {name}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-slate-500 mb-4 leading-relaxed">
                  Minima in exercitationem non suscipit corrupti. Optio quis sit ut
                  recusandae cumque debitis. Dolorem et qui repudiandae eos dolor.
                </p>
                <p className="text-xs text-red-500 italic font-medium">
                  * Terdapat biaya tambahan untuk belanja khusus di china
                </p>
              </div>
            )}

            {/* 2. Konten Jasa Titip */}
            {activeTab === "jasa" && (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="bg-white p-12 rounded-lg shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
                  <div className="w-14 h-14 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center mb-6">
                    <Banknote className="w-7 h-7" />
                  </div>
                  <h4 className="text-xl font-semibold text-slate-900 mb-2">Jasa Titip Transfer</h4>
                  <p className="text-sm text-slate-500 max-w-md">
                    Solusi pembayaran ke supplier China dengan rate terbaik dan proses yang sangat cepat.
                  </p>
                </div>
              </div>
            )}

            {/* 3. Konten Belanja Khusus */}
            {activeTab === "belanja" && (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="bg-white p-12 rounded-lg shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
                  <div className="w-14 h-14 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center mb-6">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <h4 className="text-xl font-semibold text-slate-900 mb-2">Belanja Khusus Di China</h4>
                  <p className="text-sm text-slate-500 max-w-md">
                    Kami bantu carikan barang impian Anda langsung dari pabrik di China dengan harga tangan pertama.
                  </p>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}