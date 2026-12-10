window.addEventListener('DOMContentLoaded', () => {

    capturarElementos();
    
})

const capturarElementos = () => {
    const formulario = document.querySelector('#form-busqueda');
    const campoBusqueda = document.querySelector('#nombre-pokemon');
    const resultado = document.querySelector('#resultado');
    const estado = document.querySelector('#estado');

    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();
        const nombrePokemon = campoBusqueda.value;
        const pokemon = buscarPokemon(nombrePokemon);
        mostrarPokemon(pokemon, resultado, estado);
    })

    let pokemonArray = [];

    cargarPokemon();
}

async function cargarPokemon(){
    try {
        
        estado.textContent = "Cargando datos de los Pokémon...";
        const response = await fetch('./pokemon.json');
        
        if(!response.ok){
            throw new Error("No se ha podido cargar el archivo");
        }

        pokemonArray = await response.json();

        estado.textContent = `Tenemos ${pokemonArray.length} Pokemons cargados con éxito`;

    } catch (error) {
        console.error("Ha ocurrido un error cargando los Pokemons: ", error);
        estado.textContent = "Error al cargar la Pokedex";
    }
}

const buscarPokemon = (nombrePokemon) => {
    const busqueda = nombrePokemon.trim().toLowerCase();
    return pokemonArray.find(pokemon => pokemon.name.toLowerCase() === busqueda || String(pokemon.id) === busqueda)
    
}

const mostrarPokemon = (pokemon, resultado, estado) => {
    // Con esto borramos el resultado anterior
    console.log(pokemon)
    resultado.replaceChildren();

    if(!pokemon){
        estado.textContent = "Pokémon no encontrado";
    } else {
        estado.textContent = "¡¡Pokémon encontrado!!";
    }

    const nuevaTarjeta = document.createElement('article');
    nuevaTarjeta.classList.add('tarjeta');
    
    
    
    const titulo = document.createElement('h2');
    titulo.textContent = `${pokemon.name}`;
    
    const numero = document.createElement('p');
    numero.textContent = `Número de Pokédex: ${pokemon.id}`;
    

    nuevaTarjeta.append( titulo, numero);

    resultado.append(nuevaTarjeta)

}