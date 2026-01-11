import Image from "next/image";

export default function About() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Watermark Text */}
      <div className="absolute top-10 right-0 select-none pointer-events-none opacity-5 overflow-hidden w-full">
        <span className="text-[120px] md:text-[200px] font-bold text-slate-900 uppercase whitespace-nowrap leading-none tracking-tighter">
          Tentang Kami
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative h-64 w-full shadow-lg translate-y-8 rounded-lg overflow-hidden">
              <Image src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=600" alt="Office team" fill className="object-cover" />
            </div>
            <div className="relative h-64 w-full shadow-lg rounded-lg overflow-hidden">
              <Image src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=600" alt="Meeting" fill className="object-cover" />
            </div>
          </div>

          <div>
            <span className="text-xs font-semibold text-orange-500 uppercase tracking-widest mb-3 block">Tentang Kami</span>
            <h2 className="text-3xl font-semibold text-blue-950 tracking-tight mb-2">Jasa Forwarder</h2>
            <h3 className="text-3xl font-semibold text-blue-950 tracking-tight mb-6">Terbaik Di Indonesia</h3>
            <p className="text-base text-slate-500 leading-relaxed mb-6">
              Harum in id distinctio. Ut et velit alias sit velit fugit aut. Et illum eligendi autem quam excepturi id. Alias molestias et eum consequatur aut.
            </p>
            <a href="#" className="text-orange-500 font-medium text-sm hover:underline decoration-orange-500 underline-offset-4">
              Baca Selengkapnya Disini
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}