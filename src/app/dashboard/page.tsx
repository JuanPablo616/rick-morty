'use client';

import { useEffect, useMemo, useState } from 'react';
import { getCharacters } from "@/services/api";
import type { Character } from "@/types/dashboard";

export default function DashboardPage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [filteredCharacters, setFilteredCharacters] = useState<Character[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Alive' | 'Dead' | 'unknown'>('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState({
    total: 0,
    alive: 0,
    dead: 0,
    unknown: 0,
  });

  useEffect(() => {
    loadCharacters();
  }, []);

  const loadCharacters = async () => {
    try {
      setLoading(true);
      const data = await getCharacters();

      setCharacters(data);
      setFilteredCharacters(data);
      calculateStats(data);
    } catch (err: any) {
      setError(err.message || 'Error inesperado');
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (list: Character[]) => {
    setStats({
      total: list.length,
      alive: list.filter(c => c.status === 'Alive').length,
      dead: list.filter(c => c.status === 'Dead').length,
      unknown: list.filter(c => c.status === 'unknown').length,
    });
  };

  useEffect(() => {
    let temp = [...characters];

    if (search) {
      temp = temp.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      temp = temp.filter(c => c.status === statusFilter);
    }

    setFilteredCharacters(temp);
  }, [search, statusFilter, characters]);

  const totalCharacters = useMemo(
    () => filteredCharacters.length,
    [filteredCharacters]
  );

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="container-fluid p-4">
      <h1 className="mb-4 text-2xl font-bold">Dashboard de Personajes</h1>

      {/* Stats */}
      <div className="row mb-4">
        {[
          { label: 'Total', value: stats.total },
          { label: 'Alive', value: stats.alive, color: 'text-success' },
          { label: 'Dead', value: stats.dead, color: 'text-danger' },
          { label: 'Unknown', value: stats.unknown, color: 'text-warning' },
        ].map(s => (
          <div key={s.label} className="col-md-3">
            <div className="card text-center p-3 shadow-sm">
              <h6>{s.label}</h6>
              <p className={`fw-bold ${s.color ?? ''}`}>{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="mb-4 p-3 rounded bg-gray-100">
        <div className="row g-2">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Buscar personaje..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="col-md-4">
            <select
              className="form-select"
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value as any)}
            >
              <option value="all">Todos</option>
              <option value="Alive">Alive</option>
              <option value="Dead">Dead</option>
              <option value="unknown">Unknown</option>
            </select>
          </div>

          <div className="col-md-2 d-flex align-items-center">
            <span className="text-muted">
              Total visibles: {totalCharacters}
            </span>
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="row">
        {filteredCharacters.map(character => (
          <div key={character.id} className="col-md-3 mb-4">
            <div className="card h-100 shadow-sm">
              <img src={character.image} alt={character.name} />
              <div className="card-body">
                <h5>{character.name}</h5>
                <span className={`badge ${
                  character.status === 'Alive'
                    ? 'bg-success'
                    : character.status === 'Dead'
                    ? 'bg-danger'
                    : 'bg-secondary'
                }`}>
                  {character.status}
                </span>
                <p className="text-sm text-gray-500">
                  Especie: {character.species}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCharacters.length === 0 && (
        <div className="alert alert-info mt-4">
          No se encontraron resultados.
        </div>
      )}
    </div>
  );
}
