import '../theme/PreguntasJuego.css';
import preguntasEvolucionPokemon from "../data/preguntasEvolucion";
import preguntasGeneracionPokemon from "../data/preguntasGeneracion";
import preguntasTipoPokemon from "../data/preguntasTipo";
import SelectorPreguntas from "./selectorPreguntas";

function PreguntasJuego({ onSeleccion, disabled }) {
  return (
    <div className="preguntas-juego">
      <SelectorPreguntas
        preguntas = {preguntasTipoPokemon}
        label = "Preguntas de Tipo"
        onSeleccion = {(id) => onSeleccion(id, "tipo")}
        disabled = {disabled}
      />
      <SelectorPreguntas
        preguntas = {preguntasGeneracionPokemon}
        label = "Preguntas de Generación"
        onSeleccion = {(id) => onSeleccion(id, "generacion")}
        disabled = {disabled}
      />
      <SelectorPreguntas
        preguntas = {preguntasEvolucionPokemon}
        label = "Preguntas de Evolución"
        onSeleccion = {(id) => onSeleccion(id, "evolucion")}
        disabled = {disabled}
        
      />
    </div>
  );
}

export default PreguntasJuego;