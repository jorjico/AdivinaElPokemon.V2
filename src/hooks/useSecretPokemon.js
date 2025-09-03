import React, { useState, useEffect } from 'react';
import useMaxNumberPokemon from './useMaxNumberPokemon';
import { usePokemon } from '../context/PokemonContext';

function useSecretPokemon() {
    const { maxNumberPokemon } = useMaxNumberPokemon();
    const { setPokemonSecreto } = usePokemon();                        
    const [error, setError] = useState(null);

    useEffect (() => {
        if (!maxNumberPokemon) return;

        const randomPokemon = async () => {
            try {
                const randomID = Math.floor(Math.random() * maxNumberPokemon) +1;
                const chosenPokemon = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomID}`);
                
                if (!chosenPokemon.ok) {
                    return randomPokemon();
                }

                const pokemonData = await chosenPokemon.json();
                setPokemonSecreto(pokemonData);
                setError(null);
            } catch (err) {
                setError("Error al obtener el Pokémon secreto");
                console.error(err);                    
            }
        };

        randomPokemon();
    }, [maxNumberPokemon, setPokemonSecreto]);

    return {error};

}

export default useSecretPokemon;

