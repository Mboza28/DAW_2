import "./Header.css";

function Header() {

    return (
        <header className="header">

            <div className="header-logo">
                <span className="header-icon"><img className="pokeball-logo" src="./public/pokeball.png" 
                alt="logo de Pokeball" /></span>
                <span>FRAN<span className="header-highlight">DEX</span></span>
            </div>

            <div className="header-description">
                <span className="header-label">POKÉMON DATABASE</span>
                <p>Para los futuros maestros de React y Pokémon</p>
            </div>

        </header>
    );
}

export default Header;
