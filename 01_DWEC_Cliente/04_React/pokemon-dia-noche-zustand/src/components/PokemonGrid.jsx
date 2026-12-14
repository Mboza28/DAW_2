import { useTheme } from '../context/ThemeContext'
import PokemonCard from './PokemonCard';

import chikorita from '../assets/pokemon/day/chikorita.png'
import cyndaquil from '../assets/pokemon/day/cyndaquil.png'
import totodile from '../assets/pokemon/day/totodile.png'

import gastly from '../assets/pokemon/night/gastly.png'
import hoothoot from '../assets/pokemon/night/hoothoot.png'
import spinarak from '../assets/pokemon/night/spinarak.png'

import chikoritasound from '../assets/pokemon/day/chikorita.mp3'
import cyndaquilsound from '../assets/pokemon/day/cyndaquil.mp3'
import totodilesound from '../assets/pokemon/day/totodile.mp3'

import gastlysound from '../assets/pokemon/night/gastly.mp3'
import hoothootsound from '../assets/pokemon/night/hoothoot.mp3'
import spinaraksound from '../assets/pokemon/night/spinarak.mp3'


function PokemonGrid() {

  const { theme } = useTheme();

  const dayPokemon = [
    {name: 'Chikorita', img: chikorita, sound: chikoritasound},
    {name: 'Cyndaquil', img: cyndaquil, sound: cyndaquilsound},
    {name: 'Totodile', img: totodile, sound: totodilesound}
  ]

  const nightPokemon = [
    {name: 'Gastly', img: gastly, sound: gastlysound},
    {name: 'Hoothoot', img: hoothoot, sound: hoothootsound},
    {name: 'Spinarak', img: spinarak, sound: spinaraksound}
  ]

  const pokemonList = theme === 'day' ? dayPokemon : nightPokemon;

  return (
    <main className='pokemon-grid'>
        {
          pokemonList.map(pokemon => {
            <PokemonCard
              key={pokemon.name}
              // En vez de pasar una por una todas las props name = pokemon.name, img = pokemon.img, utilizamos el operador Spread que manda TODOS
              // los datos que tiene almacenados el pokemon
              {...pokemon}
            ></PokemonCard>
          })
        }
    </main>
  )
}

export default PokemonGrid