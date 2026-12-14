import './App.css'
import { ThemeProvider } from './context/ThemeContext'
import { useTheme } from './context/ThemeContext'
import Layout from './components/Layout';


function App() {
  
  const theme = useTheme();

  return (
    <ThemeProvider>
      <Layout>

      </Layout>
    </ThemeProvider>
  )
}

export default App
