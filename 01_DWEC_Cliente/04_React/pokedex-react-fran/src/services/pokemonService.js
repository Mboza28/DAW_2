//dirección principal de la API de Pokémon
const API_URL = "https://pokeapi.co/api/v2/pokemon/";

//función encargada de consultar un Pokémon. Con export 
//permitimos que otros archivos puedan importar esta función.
//Mas adelante la usaremos desde App.jsx 
export async function obtenerPokemon(termino) {

    //limpiamos el texto recibido
    const busqueda = termino.trim().toLowerCase();

    //construimos la URL de la petición
    const url = `${API_URL}${encodeURIComponent(busqueda)}`;

    //realizamos la petición HTTP GET
    const respuesta = await fetch(url);

    //comprobamos si la respuesta ha sido correcta
    if (!respuesta.ok) {

        if (respuesta.status === 404) {
            throw new Error("No se ha encontrado ese Pokémon.");
        }

        throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    //convertimos el JSON en un objeto JavaScript
    const datos = await respuesta.json();

    //devolvemos los datos obtenidos
    return datos;
}
