export function NodoEvolucion(nodo, nombreBuscado) {
    if (nodo.species.name === nombreBuscado) return nodo;
    for (const hijo of nodo.evolves_to) {
        const encontrado = NodoEvolucion(hijo, nombreBuscado);
        if (encontrado) return encontrado;
    }
    return null;
}