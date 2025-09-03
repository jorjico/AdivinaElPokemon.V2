import { useEffect, useState } from "react";
import formaEvolucion from "../utils/formaEvolucion";
import { NodoEvolucion } from "../utils/nodoEvolution";
import { usePokemon } from "../context/PokemonContext";

const useSecretPokemonData = () => {
    const { pokemonSecreto: pokemon } = usePokemon();
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

  useEffect(() => {
    if (!pokemon) return;

    const datosPokemon = async (nombre) => {
        const datos = {
            nombre,
            generacion: "",
            tipos:[],
            esEvolucion: false,
            evolucionaA: [],
            noEvoluciona: false,
            formasDeEvolucion: [],
            imagen: pokemon.sprites.front_default
        };

        try {
            const species = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${nombre}`);
            const specieData = await species.json();

            datos.generacion = specieData.generation.name;

            datos.tipos = pokemon.types.map(t => t.type.name)

            const evolutionChain = await fetch(specieData.evolution_chain.url);
            const evolutionData = await evolutionChain.json();

            const nodo = NodoEvolucion(evolutionData.chain, nombre);

            if (nodo) {
                datos.esEvolucion = nodo.species.name !== nombre;
                datos.evolucionaA = nodo.evolves_to.map(e => e.species.name);
                datos.noEvoluciona = nodo.evolves_to.length === 0;
                datos.formasDeEvolucion = nodo.evolves_to.map(evolucion => {
                    const details = evolucion.evolution_details?.[0] || null;
                    return {
                        nombre: evolucion.species.name,
                        forma: details ? formaEvolucion(details) : null
                    };
                });
            }

            setData(datos);
            setError(null);
        } catch (err) {
            console.log("Error obteniendo información del Pokémon", err);
            setError("No se pudo obtener la información del Pokémon.");
        }
    };

    datosPokemon(pokemon.name);
  }, [pokemon]);

  return { data, error };
};

export default useSecretPokemonData; 
