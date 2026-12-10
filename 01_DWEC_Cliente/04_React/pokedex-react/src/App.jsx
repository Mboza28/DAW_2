import './App.css'
import Header from './components/Header/Header';
import SearchBar from './components/SearchBar/SearchBar';
import PokemonCard from './components/PokemonCard/PokemonCard';
import ErrorMessage from './components/ErrorMessage/ErrorMessage';
import Loading from './components/Loading/Loading'
import { obtenerPokemon } from './services/pokemonServices';
import { useState, useEffect, useCallback } from 'react';


function App() {

  const [busqueda, setBusqueda] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");


  // ¿Qué hace useCallback? Le dice a React: "Guarda esta función en memoria y NO la vuelvas a 
  // crear en futuros renderizados a menos que cambie algo de lo que hay dentro de estos corchetes []".
  const buscarPokemon = useCallback(async (termino) => {
    //Primero reseteamos el error y el pokemon anterior buscado y seteamos el cargando a true
    setCargando(true);
    setError("");
    setPokemon(null);

    // hacemos la llamada a la funcion que consulta a la api y seteamos el objeto pokemon con el resultado de la busqueda
    try {
      const datos = await obtenerPokemon(termino);
      setPokemon(datos);

    } catch (error) {
      setError(error.message);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    buscarPokemon("pikachu");
  }, [buscarPokemon]);

  function gestionarBusqueda (evento) {
    evento.preventDefault();

    if(!busqueda.trim()){
      setError("Introduce el nombre o número de un Pokémon.");
    } else {
      buscarPokemon(busqueda);
    }
  }


  return (
    <div>
      <Header />
      <section className='search-section'>
        <h1>Encuentra tu Pokémon</h1>
        <p>Descubre sus características</p>
        <SearchBar 
          busqueda = {busqueda}
          setBusqueda = {setBusqueda}
          onBuscar = {gestionarBusqueda}
          cargando = {cargando}
        />
      </section>
      <section>
        {cargando && <Loading/>}
        {error && <ErrorMessage/>}
        {pokemon && !cargando && (<PokemonCard pokemon = {pokemon}/>)}
      </section>
      
      <footer className='footer'>
        La Bolo Pokedex.
      </footer>
    </div>
  )
}

export default App
