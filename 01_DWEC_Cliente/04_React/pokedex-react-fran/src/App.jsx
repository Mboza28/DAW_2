import { useState, useEffect, useCallback } from "react";

import Header from "./components/Header/Header";
import SearchBar from "./components/SearchBar/SearchBar";
import PokemonCard from "./components/PokemonCard/PokemonCard";
import Loading from "./components/Loading";
import ErrorMessage from "./components/ErrorMessage";

import { obtenerPokemon } from "./services/pokemonService";

import "./App.css";

function App() {

    //texto que escribe el usuario en el buscador
    const [busqueda, setBusqueda] = useState("");

    //información del Pokémon que hemos recibido de la API
    const [pokemon, setPokemon] = useState(null);

    //indica si estamos esperando una respuesta
    const [cargando, setCargando] = useState(false);

    //almacena posibles mensajes de error
    const [error, setError] = useState("");

    //función que realiza la búsqueda
    const buscarPokemon = useCallback(async (termino) => {

        //activamos el estado de carga
        setCargando(true);

        //limpiamos el error anterior
        setError("");

        //eliminamos el Pokémon anterior
        setPokemon(null);

        try {

            //consultamos la PokeAPI
            const datos = await obtenerPokemon(termino);

            //guardamos los datos recibidos
            setPokemon(datos);

        //manejamos posibles errores
        } catch (error) {

            //mostramos el error en consola
            console.error(error);

            //guardamos el mensaje para mostrarlo en pantalla
            setError(error.message);

        } finally {

            //la petición ha terminado (haya salido bien o mal)
            setCargando(false);

        }

    }, []);

    //cargamos a Pikachu automáticamente al abrir la aplicación
    useEffect(() => {

        let cancelado = false; // Buena práctica por si el componente se desmonta rápido

        const cargarInicial = async () => {
        try {
            const datos = await obtenerPokemon("pikachu");
            if (!cancelado) setPokemon(datos); // setState ocurre DESPUÉS del await (asíncrono)
        } catch (err) {
            if (!cancelado) setError(err.message);
        } finally {
            if (!cancelado) setCargando(false);
        }
    };

    cargarInicial();

    return () => { cancelado = true; };

    }, [buscarPokemon]);

    //gestionamos el envío del formulario
    function gestionarBusqueda(event) {

        //evitamos que el formulario recargue la página
        event.preventDefault();

        //comprobamos que el usuario haya escrito algo
        if (!busqueda.trim()) {
            setError("Introduce el nombre o número de un Pokémon.");
            return;
        }

        //realizamos la búsqueda
        buscarPokemon(busqueda);

    }

    return (

        <main className="app-container">

            <Header />

            <section className="search-section">

                <h1>Encuentra tu Pokémon</h1>

                <p>
                    Descubre sus características, tipos y estadísticas
                </p>

                <SearchBar
                    busqueda={busqueda}
                    setBusqueda={setBusqueda}
                    onBuscar={gestionarBusqueda}
                    cargando={cargando}
                />

            </section>

            <section className="results-section">

                {cargando && <Loading />}

                {error && <ErrorMessage mensaje={error} />}

                {pokemon && !cargando && (
                    <PokemonCard pokemon={pokemon} />
                )}

            </section>

            <footer className="app-footer">
                <p>NEBRIDEX · Datos proporcionados por PokéAPI</p>
            </footer>

        </main>

    );

}

export default App;