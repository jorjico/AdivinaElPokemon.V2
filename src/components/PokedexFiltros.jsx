import '../theme/PokedexFiltros.css';
import SelectorPreguntas from "../components/selectorPreguntas";
import preguntasTipo from "../data/preguntasTipo";
import preguntasGeneracion from "../data/preguntasGeneracion";
import preguntasEvolucion from "../data/preguntasEvolucion";

function PokedexFiltro({ onFiltroCambiar }) {
    const handleCambio = (clave, valor) => {
        onFiltroCambiar(prev => ({ ...prev, [clave]: valor }));
    };

    return (
        <div className="filtrosPokedex">
            <SelectorPreguntas
                preguntas={preguntasTipo}
                label="Tipo 1"
                onSeleccion={valor => handleCambio("tipo1", valor )}
            />
            <SelectorPreguntas
                preguntas={preguntasTipo}
                label="Tipo 2"
                onSeleccion={valor => handleCambio("tipo2", valor )}
            />
            <SelectorPreguntas
                preguntas={preguntasGeneracion}
                label="Generación"
                onSeleccion={valor => handleCambio("generacion", valor )}
            />
            <SelectorPreguntas
                preguntas={preguntasEvolucion}
                label="Tipo de Evolución"
                onSeleccion={valor => handleCambio("tipoEvolucion", valor )}
            />
        </div>
    );
}

export default PokedexFiltro;