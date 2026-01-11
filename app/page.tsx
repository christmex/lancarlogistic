import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Gallery from "@/components/Gallery";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Image from "next/image";
import { Quote, ChevronDown } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen" suppressHydrationWarning>
      <Header />
      <Hero />
      <About />
      <Services />
      <Process />
      <Gallery />
      <Features />

      {/* --- Orange CTA Banner --- */}
      <section className="bg-orange-500 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <h3 className="text-2xl font-semibold text-white tracking-tight cursor-pointer hover:opacity-90">Hitung Biaya Pengiriman</h3>
            <span className="hidden md:block text-orange-300">|</span>
            <h3 className="text-2xl font-semibold text-white/80 hover:text-white transition-colors tracking-tight cursor-pointer">Cek resi</h3>
          </div>
        </div>
      </section>

      {/* --- Testimonials Section --- */}
      <section className="py-24 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-10 left-0 w-full text-center select-none pointer-events-none opacity-[0.03]">
          <span className="text-[80px] md:text-[120px] font-bold text-slate-900 uppercase">Testimonials</span>
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <h2 className="text-center text-3xl font-semibold text-blue-950 tracking-tight mb-16">
            Testimonials Lancar <span className="text-orange-500">Cargo</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[ 
              { name: "Iky Cahyo", role: "College Student", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100" },
              { name: "Picky Bobocil", role: "Retiredman", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100" },
              { name: "Zoe April", role: "College Student", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100&h=100" }
            ].map((testi, i) => (
              <div key={i} className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden">
                      <Image src={testi.img} alt={testi.name} fill className="object-cover" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">{testi.name}</h4>
                      <p className="text-xs text-slate-400">{testi.role}</p>
                    </div>
                  </div>
                  <Quote className="w-6 h-6 text-orange-500 fill-orange-500" />
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy."
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FAQ Section --- */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <h2 className="text-6xl md:text-8xl font-bold text-blue-950 tracking-tighter mb-4 opacity-90">FAQ</h2>
              <p className="text-lg text-blue-950 font-medium">Pertanyaan yang sering<br />diajukan customer</p>
            </div>
            <div className="md:col-span-8">
              <div className="space-y-6">
                {[
                  { q: "1. Quaerat et doloribus dolor ullam.", a: "Et qui cum unde et praesentium architecto. Sint corrupti eos..." },
                  { q: "2. Non expedita vero et.", a: "Example content for the second accordion item." },
                  { q: "3. Quis sint ratione temporibus.", a: "Example content for the third accordion item." }
                ].map((faq, i) => (
                  <details key={i} className="group [&_summary::-webkit-details-marker]:hidden border-b border-slate-100 pb-4">
                    <summary className="flex cursor-pointer items-center justify-between gap-1.5 text-slate-900">
                      <h3 className="font-semibold text-sm">{faq.q}</h3>
                      <div className="shrink-0 transition duration-300 group-open:-rotate-180">
                        <ChevronDown className="w-4 h-4 text-blue-900" />
                      </div>
                    </summary>
                    <div className="mt-4 leading-relaxed text-slate-500 text-xs">
                      {faq.a}
                    </div>
                  </details>
                ))}
                <div className="pt-6">
                  <button className="inline-flex items-center justify-center px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-medium rounded transition-all shadow-sm shadow-orange-200">
                    Hubungi Kami
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}