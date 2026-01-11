import { UserPlus, Package, MapPin, Wallet, ArrowRight } from "lucide-react";

const steps = [
  { icon: UserPlus, text: "Konfirmasi Ke\nCs Lancar Cargo" },
  { icon: Package, text: "Kirim Barang\nKe Gudang Kami" },
  { icon: MapPin, text: "Barang Tiba Di\nIndonesia" },
  { icon: Wallet, text: "Lakukan\nPelunasan Biaya" },
];

export default function Process() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-semibold text-blue-950 tracking-tight mb-4">Exercitationem</h2>
        <p className="text-sm text-slate-500 mb-16">Quos iusto quos iusto velit molestias.</p>

        <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center relative group">
              <div className="w-16 h-16 bg-white border border-slate-200 rounded-lg shadow-sm flex items-center justify-center mb-6 z-10">
                <step.icon className="w-7 h-7 text-slate-800" />
              </div>
              <h4 className="text-sm font-semibold text-slate-900 leading-tight whitespace-pre-line">
                {step.text}
              </h4>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-1/2 w-full h-px">
                  <ArrowRight className="w-6 h-6 text-slate-300 absolute right-[-12px] -top-3" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}