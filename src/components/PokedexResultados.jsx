import { useState } from 'react';
import '../theme/PokedexResultado.css';

function PokedexResultados({ resultados = [], loading }) {
    const [pokemonSeleccionado, setPokemonSeleccionado] = useState(null);

    const handleClick = (pokemon) => {
        setPokemonSeleccionado(pokemon);
    };

    const cerrarFoto = () => {
        setPokemonSeleccionado(null);
    };

    return (
        <div className="pokedex-container">
            <h2 className="pokedex-title">Pokémon que cumplen estas características:</h2>

            {loading ? (
                <div className='loading'>
                    <p>Cargando resultados...</p>
                    <img
                        src="/Poke_Ball.webp"
                        alt="Cargando Pokédex"
                        className="imgLoading"
                    />
                </div>
            ) : resultados.length === 0 ? (
                <p>No hay Pokémon que coincidan con los filtros.</p>
            ) : (
                <ul className="pokedex-grid">
                    {resultados.map((pokemon) => (
                        <li 
                            key={pokemon.nombre} 
                            className="pokemon-card"
                            onClick={() => handleClick(pokemon)}
                        >
                            {pokemon.nombre}
                        </li>
                    ))}
                </ul>
            )}

            {pokemonSeleccionado && (
                <div className="detalle-overlay" onClick={cerrarFoto}>
                    <div className="detalle-card" onClick={(e) => e.stopPropagation()}>
                        <h3>{pokemonSeleccionado.nombre}</h3>
                        <img 
                            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonSeleccionado.id}.png`}
                            alt={pokemonSeleccionado.nombre}
                        />
                        <button onClick={cerrarFoto}>Cerrar</button>
                    </div>
                </div>
            )}

        </div>
    );
}

export default PokedexResultados;




