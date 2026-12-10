import './PokemonStats.css'

function PokemonStats({ stats }) {

    const nombres = {
        "hp": "ps",
        "attack": "Ataque",
        "defense": "Defensa",
        "special-attack": "At. Especial",
        "special-defense": "Def. Especial",
        "speed": "Velocidad"
    }

  return (
    <section className='pokemon-stats'>
        <h3>ESTADÍSTICAS</h3>
        {
            stats.map((item) => {
                const nombre = item.stat.name;
                const valor = item.base_stat;
                const porcentaje = Math.min(valor, 100);
                
                return (
                    <div className="stat-row" key={nombre}>
                        <span className="stat-name">
                            { nombres[nombre] || nombre }
                        </span>
                        <strong className="stat-value">
                            {valor}
                        </strong>
                        <div className="stat-bar">{porcentaje}
                            <div
                                className='stat-bar-fill'
                                style= {{ width: `${porcentaje}%` }}
                                ></div>
                        </div>
                    </div>
                )
            })
        }
    </section>
  )
}

export default PokemonStats