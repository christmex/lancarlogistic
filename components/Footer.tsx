import { Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 pt-16 pb-0">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-full border border-blue-900 flex items-center justify-center text-orange-500">
                <Globe className="w-3 h-3" />
              </div>
              <span className="text-blue-900 font-semibold tracking-tight uppercase text-xs">LancarCargo</span>
            </div>
            <p className="text-xs text-slate-500">Jalan Thamrin no 24, Jakarta, Indonesia</p>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-blue-900 uppercase tracking-wide mb-4">Social</h4>
            <p className="text-xs text-slate-500">@lancarcargo</p>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-blue-900 uppercase tracking-wide mb-4">Jam Operasional</h4>
            <p className="text-xs text-slate-500">Setiap Hari : 09:00 - 17:00 WIB</p>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-blue-900 uppercase tracking-wide mb-4">Kontak</h4>
            <p className="text-xs text-slate-500 mb-1">+62 813 6520 6658</p>
            <p className="text-xs text-slate-500">info@lancarcargo.com</p>
          </div>
        </div>
      </div>
      <div className="bg-orange-500 py-4">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-white text-[10px] md:text-xs">
          <p>© Copyright <span className="font-semibold">Lancar Cargo 2022</span></p>
          <div className="flex gap-4 md:gap-8 mt-2 md:mt-0 opacity-90">
            <a href="#" className="hover:underline">Home</a>
            <a href="#" className="hover:underline">Tentang</a>
            <a href="#" className="hover:underline">Layanan</a>
            <a href="#" className="hover:underline">FAQ</a>
          </div>
        </div>
      </div>
    </footer>
  );
}