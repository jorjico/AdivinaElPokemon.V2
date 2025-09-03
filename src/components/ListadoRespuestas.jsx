const ListadoRespuestas = ({ respuestasCorrectas = [], respuestasIncorrectas = [] }) => {
  return (
    <div className='Respuestas'>
      {respuestasCorrectas.length > 0 && (
        <div className="TipoRespuesta RespuestaCorrecta">
          <h3>Respuestas Correctas</h3>
          <ul>
            {respuestasCorrectas.map((r) => (
              <li key={r.id}>{r.afirmacion}</li>
            ))}
          </ul>
        </div>
      )}

      {respuestasIncorrectas.length > 0 && (
        <div className='TipoRespuesta RespuestaIncorrecta'>
          <h3>Respuestas Incorrectas</h3>
          <ul>
            {respuestasIncorrectas.map((r) => (
              <li key={r.id}>{r.negacion}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ListadoRespuestas;
