//Hämtar data

// Beskriver en karaktär från APIet/datan
export interface Character {
  id: number;
  name: string;
  gender: string;
  status: string;
  species: string;
  createdAt: string;
  image: string | null;
}

// Beskriver API svaret med flera karaktärer
export interface CharactersResponse {
  items: Character[];
}


// Hämtar karaktärer från APIet // limit = 10 om inget annat skickas in
export async function getCharactersREST(page = 1, limit = 10): Promise<CharactersResponse> {

// Hämtar data från APIet, fetch skickar en förfrågan
// const response = await fetch("https://futuramaapi.com/api/characters");

// Hämtar vald sida och valt antal karaktärer
const response = await fetch(
  `https://futuramaapi.com/api/characters?page=${page}&size=${limit}`
);

// Stoppar om API anropet misslyckas
if (!response.ok) {
  throw new Error("Kunde inte hämta karaktärer");
}
// Gör om API svaret till JSON/data
const data = await response.json();
// Skickar tillbaka datan
return data;
}



// Hämtar en specifik karaktär från APIet
export async function getCharacterByIdREST(
  id: string
): Promise<Character | null> {
  // Hämtar karaktären med valt id
  const response = await fetch(
    `https://futuramaapi.com/api/characters/${id}`
  );

  // Returnerar null om karaktären inte finns
  if (!response.ok) {
    return null 
  }

  // Gör om API-svaret till data
  const character: Character = await response.json();

  // Skickar tillbaka karaktären
  return character;
}





