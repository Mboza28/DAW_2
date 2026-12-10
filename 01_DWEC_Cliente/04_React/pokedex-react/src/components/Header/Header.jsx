import './Header.css'

function Header() {
  return (
    <header>
        <div id="header-logo">
            <span id='header-icon'>
                <img src="/pokeball.png" alt="Logo de Pokémon" id='pokeball-logo'/>
            </span>
            <span>BOLO</span><span id='header-highlight'>DEX</span>
        </div>
        <div id="header-description">
            <span id="header-label">POKÉMON DATABASE</span>
            <p>Para los futuros maestros de React y Pokémon</p>
        </div>
    </header>
  )
}

export default Header