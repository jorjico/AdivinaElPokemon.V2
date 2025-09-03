import './App.css'
import Navbar from './components/Navbar';
import { Route, Routes } from 'react-router-dom';
import Home from './paginas/home';
import AdivinaElPokemon from './paginas/AdivinaElPokemon';
import Pokedex from './paginas/pokedex';
import Footer from './components/footer';
import JuegoOak from './paginas/juegoOak';


function App() {
  return (
    <div className="App">
      <Navbar />
      <main className="Main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/juego-oak" element={<JuegoOak />} />
          <Route path="/pokedex" element={<Pokedex />} />
        </Routes>
      </main>
      <Footer/>
    </div>
  );
}

export default App;
