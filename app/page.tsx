// Importerar Hero komponenten
import Hero from "@/components/Hero";
// import Hero from "../components/Hero";
// Importerar Header-komponenten
import Header from "../components/Header";
// import data from "@/data/characters.json";

// Importerar funktionen som hämtar karaktärer från API
import { getCharactersREST } from "@/data/characters";
import Image from "next/image";
import CharacterCard from "@/components/CharacterCard";


// Startsidan
export default async function Home({
  searchParams,
}: {
  // Hämtar page och limit från URLen
  searchParams: Promise<{ page?: string; limit?: string }>;
}) {

// Hämtar page o limit från URLen
const {page, limit} = await searchParams; 
// Omvandlar page till nummer. Finns page -> gör om till nummer, finns inte -> använd 1
const currentPage = page ? Number(page) : 1;
// Omvandlar limit till nummer
const currentLimit = limit ? Number(limit) : 10;

  // const { page, pages, items: characters } = data;
  
  //Hämtar karaktärerna från APIet
// const data = await getCharactersREST();

// Hämtar valt antal karaktärer
const data = await getCharactersREST(currentPage, currentLimit);

// console.log(data);
// console.log(currentPage);
console.log(currentLimit);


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
            <CharacterCard
              key={char.id} 
              character={char}
            />
          ))
          }
        </ul>
      </section>
    </main>
  );
}
// <li key={char.id} className="flex flex-col gap-2 rounded-xl bg-zinc-950 p-2 text-zinc-200">
//   {/* finns image som inte är null, visa den annars visa inget */}
//   {char.image && <img src={char.image} alt={char.name} />}
// </li>