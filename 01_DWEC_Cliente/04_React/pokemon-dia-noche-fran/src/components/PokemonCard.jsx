function PokemonCard( {name, img, sound}) {

  const playSound = () => {
    const audio = new Audio(sound);
    audio.play();
  }

  return (
    <div className="pokemon-card" onClick={playSound}>
      <img src={img} alt={`Imagen de ${name}`} />
      <h3>{name}</h3>
    </div>
  )
}

export default PokemonCard