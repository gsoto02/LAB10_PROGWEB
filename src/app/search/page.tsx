"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Character, FilterParams } from "@/types/character";

export default function SearchPage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<FilterParams>({
    name: "",
    status: "",
    species: "",
    type: "",
    gender: "",
  });

  const searchCharacters = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.name) params.append("name", filters.name);
      if (filters.status) params.append("status", filters.status);
      if (filters.species) params.append("species", filters.species);
      if (filters.type) params.append("type", filters.type);
      if (filters.gender) params.append("gender", filters.gender);

      const res = await fetch(
        `https://rickandmortyapi.com/api/character?${params.toString()}`
      );
      const data = await res.json();
      setCharacters(data.results || []);
    } catch (error) {
      setCharacters([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    searchCharacters();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-purple-900">
      <nav className="bg-black bg-opacity-50 backdrop-blur-sm p-4">
        <Link href="/" className="text-white hover:text-purple-300">
          ← Volver al inicio
        </Link>
        <h1 className="text-white text-2xl font-bold text-center mt-2">
          🔍 Búsqueda en Tiempo Real (CSR)
        </h1>
      </nav>

      <main className="max-w-7xl mx-auto p-8">
        {/* Filtros */}
        <div className="bg-white rounded-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <input
              type="text"
              placeholder="Nombre"
              className="border rounded-lg p-2"
              value={filters.name}
              onChange={(e) => setFilters({ ...filters, name: e.target.value })}
            />
            <select
              className="border rounded-lg p-2"
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            >
              <option value="">Todos los estados</option>
              <option value="alive">Vivo</option>
              <option value="dead">Muerto</option>
              <option value="unknown">Desconocido</option>
            </select>
            <input
              type="text"
              placeholder="Especie"
              className="border rounded-lg p-2"
              value={filters.species}
              onChange={(e) => setFilters({ ...filters, species: e.target.value })}
            />
            <input
              type="text"
              placeholder="Tipo"
              className="border rounded-lg p-2"
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            />
            <select
              className="border rounded-lg p-2"
              value={filters.gender}
              onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
            >
              <option value="">Todos los géneros</option>
              <option value="female">Femenino</option>
              <option value="male">Masculino</option>
              <option value="genderless">Sin género</option>
              <option value="unknown">Desconocido</option>
            </select>
          </div>
          <button
            onClick={searchCharacters}
            className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 w-full"
          >
            Buscar
          </button>
        </div>

        {/* Resultados */}
        {loading ? (
          <p className="text-white text-center">Cargando...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {characters.map((character) => (
              <Link
                key={character.id}
                href={`/character/${character.id}`}
                className="transform transition hover:scale-105"
              >
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <Image
                    width={300}
                    height={300}
                    src={character.image}
                    alt={character.name}
                    className="w-full h-auto"
                    loading="lazy"
                  />
                  <div className="p-4">
                    <h2 className="text-xl font-bold text-gray-800">
                      {character.name}
                    </h2>
                    <p className="text-gray-600">{character.species}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
