import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Character, ApiResponse } from "@/types/character";

// ISR: Revalidación cada 10 días (864000 segundos)
async function getCharacter(id: string): Promise<Character> {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`, {
    next: { revalidate: 864000 }, // 10 días
  });
  
  if (!res.ok) notFound();
  return res.json();
}

// SSG: Genera rutas estáticas para todos los personajes
export async function generateStaticParams() {
  const res = await fetch("https://rickandmortyapi.com/api/character");
  const data: ApiResponse = await res.json();
  
  return data.results.map((character) => ({
    id: character.id.toString(),
  }));
}

// Metadata dinámica
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const character = await getCharacter(id);
  
  return {
    title: `${character.name} - Rick and Morty`,
    description: `${character.name} - ${character.status} - ${character.species}`,
  };
}

export default async function CharacterDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const character = await getCharacter(id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 to-blue-900 p-8">
      <Link href="/" className="text-white hover:text-green-300 mb-4 inline-block">
        ← Volver al inicio
      </Link>
      
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/2">
            <Image
              width={400}
              height={400}
              src={character.image}
              alt={character.name}
              className="w-full h-auto"
              priority
            />
          </div>
          
          <div className="md:w-1/2 p-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              {character.name}
            </h1>
            
            <div className="space-y-3">
              <p>
                <strong>Estado:</strong>{" "}
                <span className={`px-2 py-1 rounded-full text-sm ${
                  character.status === "Alive" 
                    ? "bg-green-500 text-white" 
                    : character.status === "Dead" 
                    ? "bg-red-500 text-white" 
                    : "bg-gray-500 text-white"
                }`}>
                  {character.status}
                </span>
              </p>
              <p><strong>Especie:</strong> {character.species}</p>
              <p><strong>Tipo:</strong> {character.type || "Ninguno"}</p>
              <p><strong>Género:</strong> {character.gender}</p>
              <p><strong>Origen:</strong> {character.origin.name}</p>
              <p><strong>Ubicación:</strong> {character.location.name}</p>
              <p><strong>Episodios:</strong> {character.episode.length}</p>
              <p><strong>Creado:</strong> {new Date(character.created).toLocaleDateString()}</p>
            </div>
          </div>
        </div>
        
        <div className="p-8 bg-gray-50 border-t">
          <p className="text-sm text-gray-500 text-center">
            Datos revalidados cada 10 días (ISR) - Static Site Generation con revalidate
          </p>
        </div>
      </div>
    </div>
  );
}