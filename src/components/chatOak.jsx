import { useState } from "react";
import ListadoRespuestas from "./ListadoRespuestas";
import AdivinarNombre from "./AdivinarNombre";
import preguntasTipoPokemon from "../data/preguntasTipo";
import preguntasGeneracionPokemon from "../data/preguntasGeneracion";
import preguntasEvolucionPokemon from "../data/preguntasEvolucion";
import '../theme/ChatOak.css';
import oakImg from '/oak.webp';
import useSecretPokemon from "../hooks/useSecretPokemon";
import useSecretPokemonData from "../hooks/useSecretPokemonData";
import PokeballIntentosRestantes from "./pokeballIntentos";

function ChatOak() {
    const { error: errorPokemon } = useSecretPokemon();
    const { data: datosPokemon, error: errorDatos } = useSecretPokemonData();

    const [respuestasCorrectas, setRespuestasCorrectas] = useState([]);
    const [respuestasIncorrectas, setRespuestasIncorrectas] = useState([]);
    const [opcionesActivas, setOpcionesActivas] = useState([]);
    const [adivinandoNombre, setAdivinandoNombre] = useState(false);
    const [respuestaOakTemporal, setRespuestaOakTemporal] = useState("");
    const [fallosAdivinarNombre, setFallosAdivinarNombre] = useState(0);
    const [acabarJuego, setAcabarJuego] = useState(false);

    const totalFallos = fallosAdivinarNombre;

    const botonesPrincipales = [
        { id: "generacion", texto: "Preguntar por generación" },
        { id: "tipo", texto: "Preguntar por tipo" },
        { id: "evolucion", texto: "Preguntar por evolución" },
        { id: "nombre", texto: "Intentar adivinar el nombre" }
    ];

    const handleBotonPrincipal = (categoria) => {
        if (categoria === "nombre") {
            setAdivinandoNombre(true);
            setOpcionesActivas([]);
            return;
        }

        let opciones = [];
        if (categoria === "generacion") opciones = preguntasGeneracionPokemon;
        if (categoria === "tipo") opciones = preguntasTipoPokemon;
        if (categoria === "evolucion") opciones = preguntasEvolucionPokemon;

        setOpcionesActivas(opciones.map(op => ({ ...op, categoria })));
        setAdivinandoNombre(false);
    };

    const handleSubOpcion = (op) => {
        if (!datosPokemon) return;

        let esCorrecta = false;
        let mensajeOak = "";

        if (op.categoria === "generacion") {
            esCorrecta = datosPokemon.generacion === op.id;
            mensajeOak = esCorrecta ? `¡Correcto! ${op.afirmacion}` : `Lo siento entrenador, ${op.negacion}`;
        } else if (op.categoria === "tipo") {
            esCorrecta = datosPokemon.tipos.includes(op.valor);
            mensajeOak = esCorrecta ? `¡Correcto! ${op.afirmacion}` : `Lo siento entrenador, ${op.negacion}`;
        } else if (op.categoria === "evolucion") {
            esCorrecta = datosPokemon.evolucionaA.includes(op.valor);
            mensajeOak = esCorrecta ? `¡Correcto! ${op.afirmacion}` : `Lo siento entrenador, ${op.negacion}`;
        }

        setRespuestaOakTemporal(mensajeOak);

        if (esCorrecta) setRespuestasCorrectas(prev => [...prev, op]);
        else setRespuestasIncorrectas(prev => [...prev, op]);

        setOpcionesActivas([]);
    };

    const handleAdivinarNombre = (acertado) => {
        if (acertado) {
            setRespuestaOakTemporal("¡Correcto! Has adivinado el Pokémon secreto.");
            setAcabarJuego(true);
        } else {
            setRespuestaOakTemporal("¡Lo siento entrenador! No es el Pokémon secreto, sigue investigando...");
            setFallosAdivinarNombre(prev => prev + 1);
        }
        setAdivinandoNombre(false);
    };

    if (errorPokemon || errorDatos) return <p>Hubo un error, prueba de nuevo</p>;
    if (!datosPokemon) return <p>Eligiendo Pokémon a adivinar...</p>;

    return (
        <div className="chat-oak-container">

            <div className="respuestas-correctas desktop-column">
                {respuestasCorrectas.length > 0 && (
                    <ListadoRespuestas respuestasCorrectas={respuestasCorrectas} respuestasIncorrectas={[]} />
                )}
            </div>

            <div className="chat-oak-principal">
                <div className="chat-oak-imagen">
                    <img src={oakImg} alt="Profesor Oak" />
                </div>

                <div className="chat-oak-mensajes">
                    <p className="oak-mensaje">
                        Hola, soy el Profesor Oak. ¿Qué quieres preguntar sobre el Pokémon secreto?
                    </p>
                    {respuestaOakTemporal && <p className="oak-mensaje">{respuestaOakTemporal}</p>}
                </div>

                {!adivinandoNombre && !acabarJuego && opcionesActivas.length === 0 && (
                    <div className="opciones-area">
                        {botonesPrincipales.map(boton => (
                            <button
                                key={boton.id}
                                onClick={() => handleBotonPrincipal(boton.id)}
                                className="opcion-btn"
                            >
                                {boton.texto}
                            </button>
                        ))}
                    </div>
                )}

                {opcionesActivas.length > 0 && (
                    <div className="opciones-area">
                        {opcionesActivas.map(op => (
                            <button
                                key={op.id}
                                onClick={() => handleSubOpcion(op)}
                                className="opcion-btn"
                            >
                                {op.texto}
                            </button>
                        ))}
                    </div>
                )}

                {adivinandoNombre && (
                    <AdivinarNombre
                        onAdivinado={() => handleAdivinarNombre(true)}
                        onFallo={() => handleAdivinarNombre(false)}
                        acabarJuego={acabarJuego}
                    />
                )}

                <PokeballIntentosRestantes intentosFallados={totalFallos} intentosMaximos={6} />

                <div className="mobile-columns">
                    <div className="respuestas-correctas mobile-column">
                        {respuestasCorrectas.length > 0 && (
                            <ListadoRespuestas respuestasCorrectas={respuestasCorrectas} respuestasIncorrectas={[]} />
                        )}
                    </div>
                    <div className="respuestas-incorrectas mobile-column">
                        {respuestasIncorrectas.length > 0 && (
                            <ListadoRespuestas respuestasCorrectas={[]} respuestasIncorrectas={respuestasIncorrectas} />
                        )}
                    </div>
                </div>
            </div>

            <div className="respuestas-incorrectas desktop-column">
                {respuestasIncorrectas.length > 0 && (
                    <ListadoRespuestas respuestasCorrectas={[]} respuestasIncorrectas={respuestasIncorrectas} />
                )}
            </div>

        </div>
    );
}

export default ChatOak;
