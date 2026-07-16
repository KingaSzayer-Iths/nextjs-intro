import Link from "next/link";
// Importerar Character interfacet
import type { Character } from "@/data/characters";

// Återanvänder fr characters.ts, vilka props CharacterCard tar emot
interface CharacterCardProps {
    character: Character;  //propen och typen(interfacet)
}


// Skapar CharacterCard komponenten ---- parameter destructuring
export default function CharacterCard({ character, }: CharacterCardProps) {
    return (
            <li
              className="flex flex-col gap-2 rounded-xl bg-zinc-950 p-2 text-zinc-200">

              {/* conditional rendering -om karaktären har en bild visa bilden. Annars visas inget(om image är null) */}
              {character.image && <img src={character.image} alt={character.name} />}

              {/* Visar karaktärens namn */}
              <h3 className="text-lg font-bold">{character.name}</h3>
              {/* <h4 className="text-sm text-zinc-400">{character.gender} - {character.species} - {character.status}</h4> */}
              {/* <a className="text-sm pb-1 text-cyan-400 hover:text-cyan-300" href="/about">Läs mer</a> */}
                <Link href={`/characters/${character.id}`} className="text-sm pb-1 text-cyan-400 hover:text-cyan-300">
                    Läs mer
                </Link>

            </li>               

    );
}   


 //* om karaktären har en bild visa bilden. Annars visas inget(om image är null) */

// Skapar CharacterCard komponenten ------parameter destructuring
// export default function CharacterCard({ character }: CharacterCardProps) {
//     return (    
//         <li

//             key={character.id}
//             className="flex flex-col gap-2 rounded-xl bg-zinc-950 p-2 text-zinc-200"
//         >
            /* om karaktären har en bild visa bilden. Annars visas inget(om image är null) */
            // {character.image && <img src={character.image} alt={character.name} />}

//             {/* Visar karaktärens namn */}
//             <h3 className="text-lg font-bold">{character.name}</h3>
//             <a className="text-sm text-cyan-400 hover:text-cyan-300" href="/about">Läs mer</a>
//         </li>
//     );
// }
