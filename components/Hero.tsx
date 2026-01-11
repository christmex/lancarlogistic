import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-white pt-16 pb-0 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div className="max-w-xl">
              <h1 className="text-4xl md:text-6xl font-semibold text-blue-950 tracking-tight leading-tight mb-6">
                Lancar <span className="text-orange-500">Cargo</span>,<br />
                Jasa Forwarder<br />
                Terbaik Indonesia
              </h1>
            </div>
            <div className="flex flex-col justify-end items-start pb-2">
              <p className="text-base md:text-lg text-slate-500 mb-8 leading-relaxed">
                Iste tempora corporis praesentium nihil a qui autem. Deserunt repudiandae ipsa dolores cumque error inventore nam.
              </p>
              <button className="inline-flex items-center justify-center px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded transition-all shadow-sm shadow-orange-200">
                Hubungi Kami
              </button>
            </div>
          </div>
        </div>
        <div className="w-full h-96 md:h-[500px] relative">
          <Image 
            src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg"
            alt="Cargo Ship"
            fill
            className="object-cover object-center"
            priority
          />
        </div>
      </section>
  );
}