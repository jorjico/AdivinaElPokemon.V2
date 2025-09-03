import '../theme/Navbar.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';


function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const toggleMenu = () => setMenuAbierto(!menuAbierto);
  const cerrarMenu = () => setMenuAbierto(false);
  
  return (
    <>
      <nav className="navbar desktop-only">
        <Link to="/">
          <img src="/Pokeball.png" alt="Pokeball" className='pokeball-icon' />
        </Link>
        <Link to="/juego-oak">Juego con Oak</Link>
        <Link to="/pokedex">Pokédex</Link>
      </nav>

      <nav className="navbar mobile-only">
        <button className="menu-toggle" onClick={toggleMenu} aria-label="Menú">
          <img src="/Pokeball.png" alt="Menú" className="menu-icon" />
        </button>

        {menuAbierto && (
          <div className="mobile-menu">
            <Link to="/" onClick={cerrarMenu}>Home</Link>
            <Link to="/juego-oak" onClick={cerrarMenu}>Juego con Oak</Link>
            <Link to="/pokedex" onClick={cerrarMenu}>Pokédex</Link>
          </div>
        )}
      </nav>
    </>
  );
}

export default Navbar;