// Importerar alla karaktärer
import data from "@/data/characters.json";
// Importerar funktionen som hämtar en karaktär
import { getCharacterByIdREST } from "@/data/characters";
// Visar Next.js not-found-sidan
import { notFound } from "next/navigation";



// Visar en dynamisk sida för en karaktär
// Tar emot parametrar från URL:en
export default async function CharacterPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    //Väntar på att parametern id ska hämtas från URL:en, plocka ut id ur params
    const { id } = await params;
    // console.log("CharacterPage id:", id); 

    // Hämtar rätt karaktär från API:t
    const character = await getCharacterByIdREST(id);

    // Hittar rätt karaktär med hjälp av id, id ett number i JSON filen
    // const character = data.items.find(
    //     (character) => character.id === Number(id)
        // (character) => character.id.toString() === id; // om id i JSON filen är number och id i URL:en är string, konvertera number till string  
    // );

    // Om karaktären inte hittas visa not found sidan, character = undefined
    if (!character) {
        notFound();
    }


  return (
      <main className="flex min-h-screen items-center justify-center bg-zinc-950 text-white">

          {/* Visar karaktärens information */}
          <article className="mb-8 text-center">
              <h1 className="text-4xl font-bold">{character?.name} - {character?.status} </h1>
              <p className="font-light text-zinc-400">{character?.species} - {character?.gender}</p>
          </article>
      </main>
  );
}
