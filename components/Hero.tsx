// Importerar Next.js Image komponenten
import Image from "next/image";

// Skapar Hero komponenten
export default function Hero() {
  return (

    /* Hero-sektion */
    /* hero-sektionen fyller hela skärmen, Centrerar innehållet lodrätt och vågrätt, overflow-hidden gömmer d som utanför sektionen*/
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-16">

      {/* Bakgrundsbild */}
      <Image
        // object-cover bilden täcker hela sektionen, opacity-40 bilden genomskinlig
        className="object-cover opacity-90"
        src="/images/concert-live.png"
        // fill bilden fyller hela sektionen
        fill
        alt="Konsertpublik"
        loading="eager"
      />


      {/* Hero innehåll */}
      {/* z-10 texten ligger framför bilden, max-w-3xl begränsar bredden */}
      <header className="relative z-10 flex max-w-3xl flex-col items-center text-center">

        {/* Huvudrubrik */}
        {/* md:text-7xl Större rubrik på större skärmar*/}
        <h1 className="mb-6 text-5xl md:text-7xl font-extrabold leading-tight text-white">
          Hitta ditt nästa{" "}
          <span className="text-emerald-300">äventyr</span> i staden
        </h1>

        {/* Beskrivning */}
        <p className="mb-10 max-w-2xl text-lg text-zinc-200">
          Upptäck konserter, workshops, marknader och familjeaktiviteter nära dig.
        </p>

        {/* Knappar */}
        {/* Från sm (640px) ligger de bredvid varandra */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <a
            className="rounded-xl bg-teal-400 px-8 py-4 font-bold uppercase text-zinc-950 transition hover:scale-105 hover:bg-teal-300"
            href="#"
          >
            Utforska events
          </a>

          <a
            className="rounded-xl border border-teal-400 px-8 py-4 font-bold uppercase text-teal-400 transition hover:scale-105 hover:bg-teal-400/20"
            href="/about"
          >
            Om oss
          </a>
        </div>

      </header>
    </section>
  );
}