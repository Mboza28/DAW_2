import { Link, useLocation } from 'react-router-dom'



function Nav() {

  // El hook useLocation permite conocer el lugar donde me encuentro (el pathname entre otra informacion),devuelve un objeto 
  // con la información del lugar donde me encuentro y mas informacion util como:
  // pathname que es la ruta donde estamos
  // search que son los parametros de búsqueda
  
  const location = useLocation();

  return (
    <div>
        <nav>
          <ul>
            <li>
              <Link to='/Home'>Home</Link>
            </li>
            <li>
              <Link to='/users'>Users</Link>
            </li>
            <li>
              <Link to='/about'>About</Link>
            </li>
            <li>
              <Link to='/products'>Products</Link>
            </li>
          </ul>
        </nav>

        <p>Te encuentras en la ruta {location.pathname}</p>
    </div>
  )
}

export default Nav