import { useEffect, useRef } from "react";
import preguntasEvolucionPokemon from "../data/preguntasEvolucion";
import preguntasGeneracionPokemon from "../data/preguntasGeneracion";
import preguntasTipoPokemon from "../data/preguntasTipo";

function RespuestaPregunta ({
  preguntaActual, 
  categoriaActual, 
  datosPokemon, 
  handleRespuesta,
}) {
  const ultimaPreguntaHecha = useRef(null);

  useEffect(() => {
    if (!preguntaActual || !categoriaActual || !datosPokemon) return;

    if (ultimaPreguntaHecha.current === `${categoriaActual}-${preguntaActual}`) return;
    ultimaPreguntaHecha.current = `${categoriaActual}-${preguntaActual}`;

    const datosTransformados = {
      generacion: datosPokemon.generacion || "N/A",
      tipos: datosPokemon.tipos || [],
      esEvolucion: datosPokemon.esEvolucion,
      noEvoluciona: datosPokemon.noEvoluciona,
      formasDeEvolucion: datosPokemon.formasDeEvolucion || [],
      evolucionaA: datosPokemon.evolucionaA || [],
    };

    const evaluar = () => {
      let resultado = false;

      switch (categoriaActual) {
        case "generacion":
          resultado = datosTransformados.generacion === preguntaActual;
          break;

        case "tipo":
          if (preguntaActual === "doble_tipo") {
            resultado = datosTransformados.tipos.length === 2;
          } else {
            resultado = datosTransformados.tipos.includes(preguntaActual);
          }
          break;

        case "evolucion":
          if (preguntaActual === "esEvolucion") {
            resultado = datosTransformados.esEvolucion;
          } else if (preguntaActual === "noEvoluciona") {
            resultado = datosTransformados.noEvoluciona;
          } else if (preguntaActual === "evoluciona_a") {
            resultado = datosTransformados.evolucionaA.length > 0;
          } else if (preguntaActual === "evoluciona_varios") {
            resultado = datosTransformados.evolucionaA.length > 1;
          } else {
            const tipoForma = preguntaActual.replace("forma_", "");
            
            resultado = datosTransformados.formasDeEvolucion.some((evolucion) => {          
              const f = evolucion.forma;
              switch (tipoForma) {
                case "nivel":
                  return f.evolucionPorNivel;
                case "objeto":
                  return f.evolucionPorItem;
                case "intercambio":
                  return f.evolucionPorIntercambio;
                case "felicidad":
                  return f.evolucionPorFelicidad;
                case "ubicacion":
                  return f.evolucionPorLugar;
                case "movimiento":
                  return f.evolucionPorMovimiento;
                case "genero":
                  return f.evolucionPorGenero;
                case "dia":
                  return f.evolucionaDuranteElDia;
                case "noche":
                  return f.evolucionaDuranteLaNoche;
                case "belleza":
                  return f.evolucionPorBelleza;
                case "tipo_equipo":
                  return f.requiereTipoEnEquipo;
                case "condiciones_raras":
                  return f.requiereCondicionesEspeciales;
                default:
                  return false;
              }
            });
          }
          break;

        default:
          resultado = false;
      }

      let listaPreguntas = [];
      if (categoriaActual === "generacion") listaPreguntas = preguntasGeneracionPokemon;
      if (categoriaActual === "tipo") listaPreguntas = preguntasTipoPokemon;
      if (categoriaActual === "evolucion") listaPreguntas = preguntasEvolucionPokemon;

      const preguntaInfo = listaPreguntas.find((p) => p.id === preguntaActual);

      handleRespuesta(resultado, {
        categoria: categoriaActual,
        id: preguntaActual,
        texto: preguntaInfo?.texto || "",
        afirmacion: preguntaInfo?.afirmacion || "",
        negacion: preguntaInfo?.negacion || "",
      });

    };

    evaluar();

  }, [preguntaActual, categoriaActual, datosPokemon, handleRespuesta]);

  return null;
}

export default RespuestaPregunta;

