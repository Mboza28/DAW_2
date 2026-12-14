function PokemonCard( {name, img, sound} ) {

  const playSound = () => {
    const audio =                                    
  }

  return (
    <div className='pokemon-card'>
      <img src={img} alt={`Imagen de ${name}`} onClikc={playSound} />
      <audio src={sound}></audio>
      <h3>{name}</h3>
    </div>
  )
}

export default PokemonCard