import "./SearchBar.css";

//la busqueda contiene el texto escrito, setBusqueda permite actualizar ese texto,
//onBuscar ejecuta la búsqueda al enviar el formulario y cargando indica si hay
//una petición en marcha. El formulario no hace ninguna petición HTTP, su única
//responsabilidad es recoger la búsqueda y avisar a App.jsx
function SearchBar({ busqueda, setBusqueda, onBuscar, cargando }) {

    return (

        <form className="search-bar" onSubmit={onBuscar}>
            <div className="search-input-container">
                <span className="search-icon">⌕</span>
                <input
                    type="text"
                    value={busqueda}
                    onChange={(event) => setBusqueda(event.target.value)}
                    placeholder="Busca un Pokémon por nombre o número..."
                />
            </div>
            <button type="submit" disabled={cargando}>
                {cargando ? "Buscando..." : "Buscar"}
            </button>
        </form>
    );
}

export default SearchBar;
