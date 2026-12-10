import { useNavigate, useSearchParams } from 'react-router-dom';
import videojuegos from '../data/videojuegos';

function Products() {

	const navigate = useNavigate();

	const [searchParams, setSearchParams] = useSearchParams();

	/**
	  El operador OR lógico (||)
		Evalúa la expresión de la izquierda y, si el resultado es cualquier valor falsy 
		(false, 0, -0, "", null, undefined, NaN), devuelve el valor de la derecha.

	  El operador de fusión nula o Nullish Coalescing (??)
		Evalúa la expresión de la izquierda y, únicamente si el resultado es estrictamente 
		null o undefined, devuelve el valor de la derecha. Deja pasar intactos otros 
		valores falsy como 0, false o "".

	  El método .get("clave") solo puede devolver dos tipos de cosas:

	  -  Un string (si el parámetro existe en la URL, aunque esté vacío como ?titulo=,
	  en cuyo caso devuelve "").

	  -  null (si el parámetro directamente no existe en la URL).

	  Dado que .get() nunca te va a devolver un número 0 ni un booleano false, 
	  en la práctica ambos fragmentos se comportan exactamente igual en este 
	  escenario pero es recomendable usar ?? porque expresa exactamente nuestra intencion.

	  Además si extraemos un parametro numérico o booleano con el OR || daria un error
	  lógico al tratar el 0 como ausente mientras que ?? respetaría la condicion
	 */

	const genero = searchParams.get("genero") ?? "";
	const titulo = searchParams.get("titulo") ?? "";

	function actualizarFiltros(clave, valor){
		const nuevosParams = new URLSearchParams(searchParams);

		if (valor) {
			nuevosParams.set(clave, valor);
		} else {
			nuevosParams.delete(clave);
		}

		setSearchParams(nuevosParams);
	}

	const juegosFiltrados = videojuegos.filter((juego) => {
		const nuevoTitulo = titulo.trim() ? juego.nombre.toLowerCase().includes(titulo.toLowerCase().trim()) : true;
		const nuevoGenero = genero ? juego.genero === genero : true;

		return nuevoTitulo && nuevoGenero
	})

	function verDetalles(juego){

		navigate(`/products/${juego.id}`, {
			state: {
				nombre: juego.nombre,
				precio: juego.precio,
				origen: "Catálogo de videojuegos",
				mensaje: "Gracias por comprar en nuestra tienda"
			}
		})
	}

	return (
		<>
			<h1>CATÁLOGO DE VIDEOJUEGOS</h1>

			<input 
				type="text" 
				placeholder='Introduce el título' 
				value={titulo}
				onChange={(evento) => actualizarFiltros('titulo', evento.target.value)}
			/>

			<h3>Filtrar por género</h3>
			<select 
				id='generoJuego'
				value = {genero}
				onChange={(evento) => actualizarFiltros('genero', evento.target.value)}
			>
				<option value="">Todos los géneros</option>
				<option value="Acción">Acción</option>
				<option value="Aventura">Aventura</option>
				<option value="Shooter">Shooter</option>
			</select>
			<button onClick={ () => setSearchParams({}) }>Limpiar Filtros</button>

			{	juegosFiltrados.length > 0 ? (juegosFiltrados.map(juego => (
				
				<div key={juego.id}>
					<h2>{juego.nombre}</h2>
					<p>Precio: {juego.precio}</p>

					<button onClick={() => verDetalles(juego)}>
						Ver detalles
					</button>
				</div>
				))	
			) : (
				<p>No hay videojuegos que coincidan con la búsqueda</p>
			)}

			
		</>
	);
}

export default Products;