import { useTheme } from '../context/ThemeContext'
import Header from './Header'
import PokemonGrid from './PokemonGrid'

function Layout() {
  
  // Esto viene del Provider por eso desestructuramos el theme porque es la variable que proporciona el ThemeProvider
  const { theme } = useTheme();
  
  return (
    <div className={`app ${theme}`}>
      <Header></Header>
      <PokemonGrid></PokemonGrid>
    </div>
  )
}

export default Layout