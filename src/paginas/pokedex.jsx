import { useState } from "react";
import useFiltroPokedex from "../hooks/useFiltroPokedex";
import PokedexResultados from "../components/PokedexResultados";
import PokedexFiltro from "../components/PokedexFiltros";
import '../theme/Pokedex.css';

function Pokedex() {
    const [filtros, setFiltros] = useState({
        tipo1: "",
        tipo2: "",
        generacion: "",
        tipoEvolucion: "",
    });

    const { resultados, loading, masPokemon, mostrarMas } = useFiltroPokedex(filtros);

    return (
        <div className="pokedex-container">
            <PokedexFiltro onFiltroCambiar={setFiltros} />
            <PokedexResultados resultados={resultados} loading={loading}/>

            {!loading && masPokemon && (
                <button onClick={mostrarMas} className="boton-masPokemon">
                    Mostrar Pokémon
                </button>
            )}
        </div>
    );
}

export default Pokedex;