import { useEffect, useState } from "react";

function useMaxNumberPokemon() {
    const [maxNumberPokemon, setMaxNumberPokemon] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const apiMaxNumberPokemon = async () => {
            try {
                const consultaApi = await fetch('https://pokeapi.co/api/v2/pokemon-species?limit=1');
                const apiCounter = await consultaApi.json();
                setMaxNumberPokemon(apiCounter.count);
            } catch (error) {
                console.log (error);
                setError("Error al calcular el máximo de Pokémon");   
            }      
        };

        apiMaxNumberPokemon();
    }, [])

    return {maxNumberPokemon, error}
}


export default useMaxNumberPokemon;