const formaEvolucion = (evolutionDetails) => {
    const trigger =evolutionDetails.trigger.name;

    const formas = {
        evolucionPorNivel: false,
        nivelDeEvolucion: null,
        evolucionPorItem: false,
        itemEvolucion: null,
        evolucionPorIntercambio: false,
        evolucionPorFelicidad: false,
        evolucionPorLugar: false,
        evolucionPorMovimiento: false,
        evolucionPorGenero: false,
        evolucionaDuranteElDia: false,
        evolucionaDuranteLaNoche: false,
        evolucionPorBelleza: false,
        requiereTipoEnEquipo: false,
        requiereCondicionesEspeciales: false,
        tipoEvolucion: trigger,

    };

    switch (trigger) {
        case "level-up":
            formas.evolucionPorNivel = true;
            formas.nivelDeEvolucion = evolutionDetails.min_level || null;

            if (evolutionDetails.min_happiness !== undefined && evolutionDetails.min_happiness !== null) formas.evolucionPorFelicidad = true;
            if (typeof evolutionDetails.gender === "number") formas.evolucionPorGenero = true;
            if (evolutionDetails.location) formas.evolucionPorLugar = true;
            if (evolutionDetails.known_move || evolutionDetails.known_move_type) formas.evolucionPorMovimiento = true;
            if (evolutionDetails.time_of_day === "day") formas.evolucionaDuranteElDia = true;
            if (evolutionDetails.time_of_day === "night") formas.evolucionaDuranteLaNoche = true;
            break;

        case "use-item":
            formas.evolucionPorItem = true;
            formas.itemEvolucion = evolutionDetails.item?.name || null;
            break;

        case "trade":
            formas.evolucionPorIntercambio = true;
            break;
    }

  return formas;
}

export default formaEvolucion;
