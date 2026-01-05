'use client';

import { useEffect, useState } from "react";
import { getCharacters } from "@/services/api";
import { Card } from "../../components/Card";
import type { characters } from "@/types/characters";


export default function Home() {
  const [characters, setCharacters] = useState<characters[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCharacters();
  }, []);

  const loadCharacters = async () => {
    try {
      setLoading(true);
      const data = await getCharacters();
      setCharacters(data);
    } catch (err: any) {
      setError(err.message || "Error inesperado");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {characters.map(char => (
        <Card
          key={char.id}
          title={char.name}
          description={`${char.species} • ${char.status} • ${char.gender}`}
          imageUrl={char.image}
          onClick={() => console.log(char.name)}
        />
      ))}
    </div>
  );
}
