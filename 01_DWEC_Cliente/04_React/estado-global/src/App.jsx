import './App.css'
import Layout from './components/Layout'
import { userContext } from './contexts/UserContext';

function App() {
  
  const user = {name:'Miguel'};

  return (
    <>
      <userContext.Provider value={user}>
        <Layout />
      </userContext.Provider>
    </>
  )
}

export default App
