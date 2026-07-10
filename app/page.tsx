// Importerar Hero komponenten
import Hero from "@/components/Hero";
// import Hero from "../components/Hero";
// Importerar Header-komponenten
import Header from "../components/Header";
import data from "@/data/characters.json";
import Image from "next/image";


// Startsidan
export default function Home() {
  console.log(data)
  // const { page, pages, items: characters } = data;
  return (
    // Huvudinnehåll
    <main>
      {/* Visar Header o Hero */}
      <Header />
      <Hero />
      <section className="max-w-7xl mx-auto px-4 md:px-16 my-8">
        <h2 className="text-3xl font-outfit font-bold mb-2 text-cyan-600">
          Utforska Futuramas karaktärer
        </h2>
        <p className="text-sm">
          Lär känna besättningen och upptäck information om dina favoritkaraktärer.
        </p>
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(26ch,1fr))] gap-4 my-8">
          {data.items.map((char) => (
            <li
              // identifiera varje element i listan
              key={char.id}
              className="flex flex-col gap-2 rounded-xl bg-zinc-950 p-2 text-zinc-200"
            >
              {/* om karaktären har en bild visa bilden. Annars visas inget(om image är null) */}
              {char.image && <img src={char.image} alt={char.name} />}

              {/* Visar karaktärens namn */}
              <h3 className="text-lg font-bold">{char.name}</h3>
            </li>
          ))}
        </ul>

      </section>
    </main>
  );
}
// <li key={char.id} className="flex flex-col gap-2 rounded-xl bg-zinc-950 p-2 text-zinc-200">
//   {/* finns image som inte är null, visa den annars visa inget */}
//   {char.image && <img src={char.image} alt={char.name} />}
// </li>