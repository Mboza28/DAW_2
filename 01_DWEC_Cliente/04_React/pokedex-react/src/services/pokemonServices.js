const API_URL = "https://pokeapi.co/api/v2/pokemon/"

export async function obtenerPokemon(termino){

    if(!termino) return null;

    const busqueda = termino.trim().toLowerCase();

    const URL = `${API_URL}${encodeURIComponent(busqueda)}`;

    const response = await fetch(URL);
    
    if(!response.ok){
        if(response.status === 404){
            throw new Error("No se ha encontrado el Pokémon.");
        }
        throw new Error(`Error HTTP: ${response.status}`);
    }

    const data = response.json();

    return data;
}

