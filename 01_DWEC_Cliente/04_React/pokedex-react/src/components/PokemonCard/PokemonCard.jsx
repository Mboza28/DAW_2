import PokemonStats from '../PokemonStats/PokemonStats'
import './PokemonCard.css'

function PokemonCard({ pokemon }) {

    const tipos = pokemon.types.map((item) => item.type.name);
    const imagen = pokemon.sprites.other["official-artwork"].front_default || pokemon.sprites.front_default;



  return (
    <article id={`pokemon-card`}>
        <div id='pokemon-card-header'>
            <span id='pokemon-number'>
                #{String(pokemon.id).padStart(4,"0")}
            </span>
            <span id="pokemon-label">
                POKÉMON
            </span>
        </div>
        <div id="pokemon-image-container">
            <img 
                id='pokemon-image'
                src={imagen}
                alt={`Imagen de ${pokemon.name}`} />
        </div>
        <div id="pokemon-information">
            <h2>
                {pokemon.name}
            </h2>
            <div id="pokemon-types">
                {
                    tipos.map((tipo) => (
                        <span
                            key={tipo}
                            id={`type-badge`}
                        >
                            {tipo}
                        </span>
                    ))
                }
            </div>
        </div>
        <div id="pokemon-measures">
            <div>
                <span>Altura</span>
                <strong>{pokemon.height / 10}m</strong>
            </div>
            <div>
                <span>Peso</span>
                <strong>{pokemon.weight / 10}kg</strong>
            </div>
            <PokemonStats
                stats = {pokemon.stats}
            ></PokemonStats>
        </div>
    </article>
  )
}

export default PokemonCard