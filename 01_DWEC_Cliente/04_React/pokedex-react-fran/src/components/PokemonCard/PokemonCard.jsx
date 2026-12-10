import PokemonStats from "../PokemonStats/PokemonStats.jsx";
import "./PokemonCard.css";

//recibimos el Pokémon por prop
function PokemonCard({ pokemon }) {

    //extraemos los tipos del Pokémon. Como los tipos son un array
    //usamos un map()
    const tipos = pokemon.types.map(
        (item) => item.type.name
    );

    //obtenemos la ilustración oficial, si está disponible, si no
    //mostramos la frontal clásica
    const imagen =
        pokemon.sprites.other["official-artwork"].front_default
        || pokemon.sprites.front_default;
        

    return (
        <article className={`pokemon-card tipo-${tipos[0]}`}>
            <div className="pokemon-card-header">
                <span className="pokemon-number">
                    #{String(pokemon.id).padStart(4, "0")}
                </span>
                <span className="pokemon-label">
                    POKÉMON
                </span>
            </div>
            <div className="pokemon-image-container">
                <img
                    className="pokemon-image"
                    src={imagen}
                    alt={`Ilustración de ${pokemon.name}`}
                />
            </div>
            <div className="pokemon-information">
                <h2>
                    {pokemon.name}
                </h2>
                <div className="pokemon-types">
                    {tipos.map((tipo) => (
                        <span
                            key={tipo}
                            className={`type-badge tipo-${tipo}`}
                        >
                            {tipo}
                        </span>
                    ))}
                </div>
                <div className="pokemon-measures">
                    <div>
                        <span>ALTURA</span>
                        <strong>{pokemon.height / 10} m</strong>
                    </div>
                    <div>
                        <span>PESO</span>
                        <strong>{pokemon.weight / 10} kg</strong>
                    </div>
                </div>
                <PokemonStats pokemon={pokemon} />
            </div>
        </article>
    );
}

export default PokemonCard;
