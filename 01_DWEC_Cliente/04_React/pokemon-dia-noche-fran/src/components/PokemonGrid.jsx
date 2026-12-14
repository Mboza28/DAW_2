import { useTheme } from "../context/ThemeContext"
import PokemonCard from "./PokemonCard"

import chikorita from "../assets/pokemon/day/chikorita.png"
import cyndaquil from "../assets/pokemon/day/cyndaquil.png"
import totodile from "../assets/pokemon/day/totodile.png"

import chikoritaSound from "../assets/pokemon/day/chikorita.mp3"
import cyndaquilSound from "../assets/pokemon/day/cyndaquil.mp3"
import totodileSound from "../assets/pokemon/day/totodile.mp3"

import hoothoot from "../assets/pokemon/night/hoothoot.png"
import gastly from "../assets/pokemon/night/gastly.png"
import spinarak from "../assets/pokemon/night/spinarak.png"

import hoothootSound from "../assets/pokemon/night/hoothoot.mp3"
import gastlySound from "../assets/pokemon/night/gastly.mp3"
import spinarakSound from "../assets/pokemon/night/spinarak.mp3"

function PokemonGrid() {

  const { theme } = useTheme();

  const dayPokemon = [
    {name: "Chikorita", img: chikorita, sound: chikoritaSound},
    {name: "Cyndaquil", img: cyndaquil, sound: cyndaquilSound},
    {name: "Totodile", img: totodile, sound: totodileSound}
  ]

  const nightPokemon = [
    {name: "Hoothoot", img: hoothoot, sound: hoothootSound},
    {name: "Gastly", img: gastly, sound: gastlySound},
    {name: "Spinarak", img: spinarak, sound: spinarakSound}
  ]

  const pokemonList = theme === "day" ? dayPokemon : nightPokemon;

  return (
    <main className="pokemon-grid">
      {pokemonList.map(pokemon => (
        <PokemonCard 
          key={pokemon.name} 
          // En vez de pasar una por una todas las props name = pokemon.name, img = pokemon.img, utilizamos el operador Spread que manda TODOS
          // los datos que tiene almacenados el pokemon
          {...pokemon}/>
      ))}
    </main>
  )
}

export default PokemonGrid