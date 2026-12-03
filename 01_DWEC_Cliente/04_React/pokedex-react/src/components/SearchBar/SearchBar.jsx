import './SearchBar.css'

function SearchBar( { busqueda, setBusqueda, onBuscar, cargando } ) {
  return (
    <form onSubmit={ onBuscar } id='search-bar'>
        <div id='search-input-container'>
            <span id='search-icon'>🔎</span>
            <input 
                type="text" 
                placeholder='Busca un Pokémon por nombre o número...'
                value={ busqueda }
                onChange={(event) => setBusqueda(event.target.value)}/>
        </div>
        <button type="submit" disabled={ cargando }>
            {cargando ? "Buscando..." : "Buscar"}
        </button>
    </form>
  )
}

export default SearchBar