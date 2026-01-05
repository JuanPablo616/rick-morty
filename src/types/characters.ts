export type CharacterStatus  = "Alive" | "Dead" | "Unknown"
export type CharacterGender = "Female" | "Male" | "Genderless" | "Unknown"

export interface characters {
  id: number
  name: string
  species: string
  status: CharacterStatus
  gender: CharacterGender
  image: string
}


