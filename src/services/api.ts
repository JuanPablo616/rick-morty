export async function getCharacters() {
  const response = await fetch("https://rickandmortyapi.com/api/character")

  if (!response.ok) {
    throw new Error("Error al obtener personajes")
  }

  const data = await response.json()
  return data.results
}
