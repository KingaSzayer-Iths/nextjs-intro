// Kontakt sidan
export default function ContactPage() {
  return (
    // Huvudinnehåll
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 px-6 text-white">
      <section className="max-w-3xl text-center">
        {/* Rubrik */}
        <h1 className="mb-6 text-5xl font-extrabold">
          Kontakta <span className="text-cyan-300">Evently</span>
        </h1>

        <p className="text-lg text-zinc-300">
          Har du frågor om våra events? Hör gärna av dig till oss så hjälper vi dig.
        </p>
      </section>
    </main>
  );
}