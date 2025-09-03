import { useState } from "react";
import ListadoRespuestas from "./ListadoRespuestas";
import PreguntasJuego from "./preguntasJuego";
import useSecretPokemon from "../hooks/useSecretPokemon";
import useSecretPokemonData from "../hooks/useSecretPokemonData";
import RespuestaPregunta from "./RespuestaPregunta";
import AdivinarNombre from "./AdivinarNombre";
import PokeballIntentosRestantes from "./pokeballIntentos";

function Juego() {
    const { error: errorPokemon } = useSecretPokemon();
    const { data: datosPokemon, error: errorDatos } = useSecretPokemonData();

    const [preguntaSeleccionada, setPreguntaSeleccionada] = useState("");
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("");
    const [respuestasCorrectas, setRespuestasCorrectas] = useState([]);
    const [respuestasIncorrectas, setRespuestasIncorrectas] = useState([]);
    const [disabled, setDisabled] = useState(false);
    const [acabarJuego, setAcabarJuego] = useState(false);
     const [fallosAdivinarNombre, setFallosAdivinarNombre] = useState(0);

    const handleSeleccion = (id, categoria) => {
        setPreguntaSeleccionada(id);
        setCategoriaSeleccionada(categoria);
        setDisabled(true);
    };

    const handleRespuesta = (esCorrecta, preguntaInfo) => {
        if (esCorrecta) {
            setRespuestasCorrectas((prev) => [...prev, preguntaInfo]);
        } else {
            setRespuestasIncorrectas((prev) => [...prev, preguntaInfo]);
        }
        setDisabled(false);
    };

  
    const handleResultado = () => {
        setAcabarJuego(true);
    };

    const handleFallosAdivinarNombre = () => {
        setFallosAdivinarNombre((prev) => prev + 1);
    };

    const totalFallos = fallosAdivinarNombre;

    if (errorPokemon || errorDatos) return <p>Hubo un error, prueba de nuevo</p>;
    if (!datosPokemon) return <p>Eligiendo Pokémon a adivinar...</p>;

    return (
        <div>
            <h2>¿Qué Pokémon es éste?</h2>

            <PokeballIntentosRestantes intentosFallados={totalFallos} intentosMaximos={6} />

            <PreguntasJuego onSeleccion={handleSeleccion} disabled={disabled || acabarJuego} />

            <RespuestaPregunta
                preguntaActual={preguntaSeleccionada}
                categoriaActual={categoriaSeleccionada}
                datosPokemon={datosPokemon}
                handleRespuesta={handleRespuesta}
            />

            <ListadoRespuestas
                respuestasCorrectas={respuestasCorrectas}
                respuestasIncorrectas={respuestasIncorrectas}
            />

            <AdivinarNombre
                onAdivinado={handleResultado}
                onFallo={handleFallosAdivinarNombre}
                acabarJuego={acabarJuego}
            />
        </div>
    );
}

export default Juego;

