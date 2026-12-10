import videojuegos from '../data/videojuegos';
import { useParams, useNavigate, useLocation } from 'react-router-dom';

function ProductDetail() {

    const { id } = useParams();

    // navigate admite parametros de rutas directas o para ir hacia atras en el historial a la ultima pagina visitada con el (-1) o para avanzar 
    // hacia la siguiente con el (1) esto se usa en el caso de las breadcrumbs (migas de pan) es decir rutas construidas que tienen avance.

    const navigate = useNavigate();
    const location = useLocation();

    const datosRecibidos = location.state;

        const videojuego = videojuegos.find(juego => juego.id === Number(id));

    if (!videojuego) {
        return <h2>Videojuego no encontrado</h2>
    }

    return (
        <>
            <h1>{videojuego.nombre}</h1>
            <p>Género: {videojuego.genero}</p>
            <p>Precio: {videojuego.precio}</p>
            <p>Plataforma: {videojuego.plataforma}</p>
            <p>Descripción: {videojuego.descripcion}</p>

            <p>Informacion recibida durante la navegacion</p>
            
            {datosRecibidos ? (
                <>
                <p>Nombre: {datosRecibidos.nombre}</p>
                <p>Precio: {datosRecibidos.precio}</p>
                <p>Precio: {datosRecibidos.precio}</p>
                <p>Mensaje recibido: {datosRecibidos.mensaje}</p>
                </>
            ) : (
                <p>No ha recibido informacion adicional</p>
            )}

            <button onClick={() => navigate("/products")}>
                Volver a productos
            </button>
        </>
    )
}

export default ProductDetail;