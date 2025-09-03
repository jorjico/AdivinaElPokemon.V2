import { useCallback, useEffect, useRef, useState } from "react";
import { NodoEvolucion } from "../utils/nodoEvolution";
import formaEvolucion from "../utils/formaEvolucion";

function useFiltroPokedex({ tipo1, tipo2, generacion, tipoEvolucion }) {
    const limitInicial = 100;
    const [PokemonCargados, setPokemonCargados] = useState([]);
    const [resultados, setResultados] = useState([]);
    const [loading, setLoading] = useState(false);
    const [pokemonVisible, setPokemonVisible] = useState(50);
    const [masPokemon, setMasPokemon] = useState(true);

    const offsetRef = useRef(0);
    const finCargaRef = useRef(false);
    const loadingRef = useRef(false);
    const filtroAplicadoRef = useRef(false);
    const PokemonCargadosRef = useRef([]);
    const pokemonVisibleRef = useRef(pokemonVisible);


    useEffect(() => { 
        PokemonCargadosRef.current = PokemonCargados;
        }, [PokemonCargados]);

    useEffect(() => {
        pokemonVisibleRef.current = pokemonVisible;
    }, [pokemonVisible]);

    const aplicaFiltros = useCallback(
        (p) => {
            if (tipo1 && !p.tipos.includes(tipo1)) return false;
            if (tipo2 && tipo2 !== tipo1 && !p.tipos.includes(tipo2)) return false;
            if (generacion && p.generacion !== generacion) return false;

            if (tipoEvolucion) {
                if (Array.isArray(tipoEvolucion)) {
                    if (!p.tipoEvolucion.some(evo => tipoEvolucion.includes(evo))) return false;
                } else {
                if (!p.tipoEvolucion.includes(tipoEvolucion)) return false;
                }
            }
            return true;
        }, [tipo1, tipo2, generacion, tipoEvolucion]
    );

    const cargarBatch = useCallback(async () => {
        if (loadingRef.current || finCargaRef.current) return;
        loadingRef.current = true;
        setLoading(true);

        try {
            const url = `https://pokeapi.co/api/v2/pokemon?limit=${limitInicial}&offset=${offsetRef.current}`;
            const response = await fetch(url);
            const data = await response.json();

            if (!data.results || data.results.length === 0) {
                finCargaRef.current = true;
                return;
            }


            const listaPokemon = await Promise.all(data.results.map(async p => {
                try {
                    const detalles = await fetch(p.url).then(r => r.json());
                    const especie = await fetch(detalles.species.url).then(r => r.json());

                    const tipos = detalles.types.map(t => t.type.name);
                    let tipoEvolucionReal = [];

                    if (especie.evolves_from_species) tipoEvolucionReal.push("esEvolucion");

                    const cadenaData = await fetch(especie.evolution_chain.url).then(r => r.json());
                    const nodo = NodoEvolucion(cadenaData.chain, especie.name);

                    if (nodo) {
                        if (nodo.evolves_to.length > 0) {
                            tipoEvolucionReal.push("puedeEvolucionar");
                            tipoEvolucionReal.push("evoluciona_a");
                            if (nodo.evolves_to.length > 1) {
                                tipoEvolucionReal.push("evoluciona_varios");
                            }
                        } else if (!especie.evolves_from_species) {
                            tipoEvolucionReal.push("noEvoluciona");
                        }                     

                        nodo.evolves_to.forEach(evolucion =>
                            evolucion.evolution_details.forEach(detail => {
                                const info = formaEvolucion(detail);
                                if (info.evolucionPorNivel) tipoEvolucionReal.push("forma_nivel");
                                if (info.evolucionPorItem) tipoEvolucionReal.push("forma_objeto");
                                if (info.evolucionPorIntercambio) tipoEvolucionReal.push("forma_intercambio");
                                if (info.evolucionPorFelicidad) tipoEvolucionReal.push("forma_felicidad");
                                if (info.evolucionaDuranteElDia) tipoEvolucionReal.push("forma_dia");
                                if (info.evolucionaDuranteLaNoche) tipoEvolucionReal.push("forma_noche");
                                if (info.evolucionPorMovimiento) tipoEvolucionReal.push("forma_movimiento");
                                if (info.evolucionPorBelleza) tipoEvolucionReal.push("forma_belleza");
                                if (info.requiereTipoEnEquipo) tipoEvolucionReal.push("forma_tipo_equipo");
                                if (info.requiereCondicionesEspeciales) tipoEvolucionReal.push("forma_condiciones_raras");
                            })
                        );
                    }

                    return {
                        id: detalles.id,
                        nombre: p.name,
                        tipos,
                        generacion: especie.generation.name,
                        tipoEvolucion: tipoEvolucionReal
                    };
                } catch (error) {
                    console.error("Error cargando Pokémon:", error);
                    return null;
                }
            }));

            const nuevosPokemon = listaPokemon.filter(p => p !== null);
            setPokemonCargados(prev => {
                offsetRef.current += limitInicial;
                return [...prev, ...nuevosPokemon];
            });

        } catch (error) {
            console.error("Error al buscar el Pokémon:", error);

        } finally {
            loadingRef.current = false;
            setLoading(false);
        }

    }, [limitInicial]);

    const actualizarResultados = useCallback(() => {
        const filtrados = PokemonCargadosRef.current.filter(aplicaFiltros);
        setResultados(filtrados.slice(0, pokemonVisibleRef.current));
        setMasPokemon(filtrados.length > pokemonVisibleRef.current || !finCargaRef.current);
    }, [aplicaFiltros]);

    const cargarYActualizar = useCallback(async () => {
        await cargarBatch();
        actualizarResultados();
    }, [cargarBatch, actualizarResultados]);
    
    useEffect(() => {
        if (!filtroAplicadoRef.current) {
            cargarYActualizar();
        }
    }, [cargarYActualizar]);

    useEffect(() => {
        filtroAplicadoRef.current = true;
        offsetRef.current = 0;
        finCargaRef.current = false;
        setPokemonCargados([]);
        setPokemonVisible(50);
        setMasPokemon(true);
        cargarYActualizar();
    }, [tipo1, tipo2, generacion, tipoEvolucion, cargarYActualizar]);

    const mostrarMas = async () => {
        pokemonVisibleRef.current += 50;
        setPokemonVisible(pokemonVisibleRef.current);
        await cargarYActualizar();
    };

    return {
        resultados: filtroAplicadoRef.current ? resultados : [],
        loading,
        masPokemon,
        mostrarMas
    };
}

export default useFiltroPokedex;


        