import Image from "next/image";

export default function Gallery(){
    return (
    <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="grid grid-cols-3 gap-4 h-96">
              <div className="h-full pt-12 relative">
                <Image src="https://images.unsplash.com/photo-1577705998148-6da4f3963bc8?auto=format&fit=crop&q=80&w=300" alt="Ship" fill className="object-cover rounded shadow-md" />
              </div>
              <div className="h-full relative">
                <Image src="https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&q=80&w=300" alt="Plane" fill className="object-cover rounded shadow-md" />
              </div>
              <div className="h-full pt-20 relative">
                <Image src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=300" alt="Container" fill className="object-cover rounded shadow-md" />
              </div>
            </div>
            <div className="pl-0 lg:pl-10">
              <h2 className="text-4xl font-semibold text-blue-950 tracking-tight mb-2">
                Lancar <span className="text-orange-500">Cargo</span>
              </h2>
              <p className="text-xl font-medium text-slate-900 mb-8">Cepat - Aman - Terpercaya</p>
              <button className="inline-flex items-center justify-center px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded transition-all shadow-sm shadow-orange-200">
                Hubungi Kami
              </button>
            </div>
          </div>
        </div>
      </section>
    );
}