import { createContext, useContext, useState } from 'react';

const PokemonContext = createContext();

export const usePokemon = () => useContext(PokemonContext);

export const PokemonProvider = ({ children }) => {
    const [pokemonSecreto, setPokemonSecreto] = useState(null);

    return (
        <PokemonContext.Provider value={{ pokemonSecreto, setPokemonSecreto }}>
            {children}
        </PokemonContext.Provider>
    );
};

export { PokemonContext };