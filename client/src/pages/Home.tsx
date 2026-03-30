import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Benefits } from "@/components/sections/Benefits";
import { LeadForm } from "@/components/sections/LeadForm";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow">
        <Hero />
        <Benefits />
        {/* Placeholder for an intermediate section if needed, keeps layout balanced */}
        <section className="py-20 bg-white">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
             <h2 className="text-3xl font-black mb-6">Готовы к новому сезону?</h2>
             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
               Своевременная замена изношенных деталей — залог успешного сбора урожая без непредвиденных остановок. Доверьте обеспечение техникой профессионалам.
             </p>
           </div>
        </section>
        <LeadForm />
      </div>
      <Footer />
    </main>
  );
}
