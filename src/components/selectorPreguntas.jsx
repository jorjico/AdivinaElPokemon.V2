import '../theme/variables.css';
import '../theme/SelectorPreguntas.css';

function SelectorPreguntas({ preguntas, label, onSeleccion, disabled }) {
    return (
        <div className='TipoPregunta'> 
            <label>{label}</label>
            <select onChange={(e) => onSeleccion(e.target.value)} disabled={disabled}>
                <option value="">Selecciona una pregunta</option>
                {preguntas.map(preg => (
                    <option key={preg.id} value={preg.id}>
                        {preg.texto}
                    </option>
                ))}
            </select>
        </div>
    );
}

export default SelectorPreguntas; 

