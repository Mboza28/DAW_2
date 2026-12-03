window.addEventListener("DOMContentLoaded", () => {

	capturarElementos();
});

function capturarElementos() {
	const formulario = document.querySelector("#form-busqueda");
	const campoBusqueda = document.querySelector("#nombre-pokemon");
	const resultado = document.querySelector("#resultado");
	const estado = document.querySelector("#estado");

  formulario.addEventListener("submit", (event) => {
    event.preventDefault();
    const nombrePokemon = campoBusqueda.value;
    const pokemon = buscarPokemon(nombrePokemon);
    mostrarPokemon(pokemon, resultado, estado);
  })

  let pokemonArray = [];

  //cargarPokemon();
}

/*async function cargarPokemon() {
  try {
    estado.textContent = "Cargando Pokédex...";
    // const response = await fetch("./pokemon.json");
    const response = await fetch("https://www.pokeapi.co/api/v2/pokemon?limit=10");

    if(!response.ok){
      throw new Error("No se ha podido cargar el archivo");
    }

    pokemonArray = await response.json();

    estado.textContent = `Tenemos ${pokemonArray.length} Pokémon disponibles`;
    
  } catch (error) {
    
    console.error(error);
    estado.textContent = "Error al cargar la Pokédex";
  }
}*/

/*function buscarPokemon(nombrePokemon) {
  const busqueda = nombrePokemon.trim().toLowerCase();

  return pokemonArray.find(pokemon => 
    pokemon.nombre.toLowerCase() === busqueda ||
    String(pokemon.id) === busqueda
  )
}*/

async function buscarPokemon(termino, resultado, estado){

  const busqueda = termino.trim().toLowerCase();

  if(!busqueda){
    estado.textContent = "Por favor introduce el nombre o el número de un Pokémon";
  } else {
    resultado.replaceChildren();
    estado.textContent = "Buscando Pokémon...";

    try {
      // Existe una funcion llamada encodeURIComponent que modifica un texto para que se pueda usar de forma segura en la url de una dirección
      const url = `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(busqueda)}`;
      const response = await fetch(url);

      if(!response.ok){
        if(response.status === 404){
          throw new Error("No existe ese Pokémon");
        } else {
          throw new Error(`Error HTTP: ${response.status}`);
        }
      } else {
        const data = response.json();
        mostrarPokemon(data);
      }
    } catch (error) {
      console.error(error);
      estado.textContent = error.message;
    }
  }
}

function mostrarPokemon(pokemon) {

  estado.textContent = "Pokémon encontrado";

  /* resultado.replaceChildren();

  if(!pokemon) {
    estado.textContent = "Pokémon no encontrado";
  }else{
    estado.textContent = "¡¡Pokémon encontrado!!";
  } */

  const tarjeta = document.createElement("article");

  tarjeta.classList.add("tarjeta");

  const imagen = document.createElement("img");

  imagen.src = pokemon.sprites.other.home.front_default;
  imagen.alt = `Imagen de ${pokemon.name}`;

  const titulo = document.createElement("h2");

  titulo.textContent = pokemon.name;

  const numero = document.createElement("p");

  numero.textContent = `Número de Pokédex: ${pokemon.id}`;

  const tipos = pokemon.types.map((tipo) => tipo.type.name).join(" / ");
  const tipo = document.createElement("p");

  tipo.textContent = `Tipo del Pokémon: ${tipos}`;

  const peso = document.createElement("p");

  peso.textContent = `Peso del Pokémon: ${pokemon.weight / 10 }kg`;

  const altura = document.createElement("p");

  altura.textContent = `Altura del Pokémon: ${pokemon.height / 10 }m`;

  tarjeta.append(imagen, titulo, numero, tipo, peso, altura);

  resultado.append(tarjeta);
}

async function insertarPokemon(){

  const nuevoPokemon = {
    nombre: "Hugo",
    tipo: "Fuego",
    altura: 1.85,
    peso: 100
  }

  const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon/newPokemon", {
    method: "POST",
    headers: {
      "Content-Type" : "application/json"
    },
    body: JSON.stringify(nuevoPokemon)
  })

  const datos = await respuesta.json();
  console.log(datos);

}


