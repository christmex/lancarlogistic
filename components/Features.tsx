import { LayoutGrid, ShieldCheck, CreditCard, LocateFixed, BadgePercent, Headset } from "lucide-react";

const features = [
  { icon: LayoutGrid, title: "Door To Door", desc: "Et Voluptas Ullam. Dolor Totam Eligendi Eos Officia Ipsam Doloremque." },
  { icon: ShieldCheck, title: "Garansi 100%", desc: "Amet Aperiam Non Sunt. Sunt Animi Tenetur Suscipit Explicabo Neque." },
  { icon: CreditCard, title: "Pembayaran Mudah", desc: "Amet Aperiam Non Sunt. Sunt Animi Tenetur Suscipit Explicabo Neque." },
  { icon: LocateFixed, title: "Live Tracking", desc: "Et Voluptas Ullam. Dolor Totam Eligendi Eos Officia Ipsam Doloremque." },
  { icon: BadgePercent, title: "Tanpa Biaya Tambahan", desc: "Amet Aperiam Non Sunt. Sunt Animi Tenetur Suscipit Explicabo Neque." },
  { icon: Headset, title: "Konsultasi Gratis", desc: "Amet Aperiam Non Sunt. Sunt Animi Tenetur Suscipit Explicabo Neque." },
];

export default function Features() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-12">
          <span className="text-xs font-semibold text-orange-500 uppercase tracking-widest mb-3 block">Autem</span>
          <h2 className="text-3xl font-semibold text-blue-950 tracking-tight">Velit Distinctio Quia</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {features.map((f, i) => (
            <div key={i} className="flex gap-4">
              <div className="shrink-0">
                <div className="w-10 h-10 bg-orange-50 rounded flex items-center justify-center text-orange-500">
                  <f.icon className="w-5 h-5" />
                </div>
              </div>
              <div>
                <h4 className="text-base font-semibold text-slate-900 mb-2">{f.title}</h4>
                <p className="text-xs leading-relaxed text-slate-500">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}