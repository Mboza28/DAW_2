import "./PokemonStats.css";

function PokemonStats({ pokemon }) {

    //nombres que queremos mostrar en castellano
    const nombres = {
        hp: "PS",
        attack: "Ataque",
        defense: "Defensa",
        "special-attack": "At. especial",
        "special-defense": "Def. especial",
        speed: "Velocidad"
    };

    return (

        <section className="pokemon-stats">
            <h3>ESTADÍSTICAS</h3>
            {pokemon.stats.map((item) => {
                //obtenemos el nombre de la estadística
                const nombre = item.stat.name;
                //obtenemos su valor numérico
                const valor = item.base_stat;
                //calculamos el porcentaje para la barra
                const porcentaje = Math.min(valor, 100);
                return (
                    <div className="stat-row" key={nombre}>
                        <span className="stat-name">
                            {nombres[nombre] || nombre}
                        </span>
                        <strong className="stat-value">
                            {valor}
                        </strong>
                        <div className="stat-bar">
                            <div
                                className="stat-bar-fill"
                                style={{ width: `${porcentaje}%` }}
                            />
                        </div>
                    </div>
                );
            })}
        </section>
    );
}

export default PokemonStats;
