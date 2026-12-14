import { useTheme } from '../context/ThemeContext'

function ThemeToggle() {

  // El use theme me da la posibilidad de obtener valor o funciones creadas dentro del contexto
  const { theme, toggleTheme } = useTheme();

  return (
    <button className='theme-toggle' onClick={ toggleTheme }>
        {theme === 'day' ? 'Modo Noche🌙' : 'Modo Dia☀️'}
    </button>
  )
}

export default ThemeToggle