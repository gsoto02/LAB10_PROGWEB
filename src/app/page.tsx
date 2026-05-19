import Link from "next/link";
import Image from "next/image";
import { Character, ApiResponse } from "@/types/character";

// SSG - Forzar caché
async function getCharacters(): Promise<Character[]> {
  const res = await fetch("https://rickandmortyapi.com/api/character", {
    cache: "force-cache", // SSG: guarda en caché estático
  });
  
  if (!res.ok) throw new Error("Error al cargar personajes");
  
  const data: ApiResponse = await res.json();
  return data.results;
}

export default async function Home() {
  const characters = await getCharacters();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800">
      <nav className="bg-black bg-opacity-50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-white text-3xl font-bold text-center">
            🪐 Rick and Morty - Galería de Personajes (SSG)
          </h1>
          <p className="text-gray-300 text-center mt-2">
            Datos estáticos generados en build time
          </p>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {characters.map((character) => (
            <Link
              key={character.id}
              href={`/character/${character.id}`}
              className="transform transition hover:scale-105"
            >
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl">
                <Image
                  width={300}
                  height={300}
                  src={character.image}
                  alt={character.name}
                  className="w-full h-auto"
                  loading="lazy" // Lazy Loading
                />
                <div className="p-4">
                  <h2 className="text-xl font-bold text-gray-800 capitalize">
                    {character.name}
                  </h2>
                  <div className="flex justify-between items-center mt-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      character.status === "Alive" 
                        ? "bg-green-500 text-white" 
                        : character.status === "Dead" 
                        ? "bg-red-500 text-white" 
                        : "bg-gray-500 text-white"
                    }`}>
                      {character.status}
                    </span>
                    <span className="text-gray-500 text-sm">
                      #{character.id}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
