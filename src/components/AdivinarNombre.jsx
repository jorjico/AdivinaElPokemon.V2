import '../theme/AdivinarNombre.css';
import { useState } from "react";
import { usePokemon } from "../context/PokemonContext";

function AdivinarNombre({ onAdivinado, onFallo, intentosMaximos = 6, acabarJuego }) {
    const { pokemonSecreto } = usePokemon();
    const [pokemonInput, setPokemonInput] = useState("");
    const [intentos, setIntentos] = useState(0);
    const [mensaje, setMensaje] = useState("");


    const handleInput = () => {
        if (!pokemonInput || typeof pokemonInput !== "string") return;
        
        const pokemonInputMinusculas = pokemonInput.trim().toLowerCase();
        const pokemonCorrecto = (pokemonSecreto.name ?? "").toLowerCase();

        if(!pokemonInputMinusculas) return;

        const nuevoIntento = intentos +1;
        setIntentos(nuevoIntento);

        if (pokemonInputMinusculas === pokemonCorrecto) {
            setMensaje(`Has acertado, el Pokémon Secreto era ${pokemonSecreto.name}`);
            onAdivinado(true);
        } else {
            const nuevoIntento = intentos + 1;
            setIntentos(nuevoIntento);

            if (nuevoIntento >= intentosMaximos) {
                setMensaje(`Estudia mejor la Pokédex y la próxima vez acertarás. El Pokémon secreto era ${pokemonSecreto.name}`);
                onAdivinado(false);
            } else {
                setMensaje(`Te quedan ${intentosMaximos - nuevoIntento} intentos`);
            }

            onFallo();
        }

    };

    const finDelJuego = acabarJuego;

    return (
        <div className='AdivinarPokemon'>
            <h2>El Pokémon secreto es...</h2>
            <div className='input-button'> 
                <input
                    type="text"
                    value={pokemonInput}
                    onChange={(e) => setPokemonInput(e.target.value)}
                    disabled={finDelJuego}
                    placeholder="Nombre del Pokémon Secreto"
                    onKeyDown={(e) => {
                        if (e.key === "Enter" && !finDelJuego) {
                            handleInput();
                        }
                    }}
                />
                <button onClick={handleInput} disabled={finDelJuego}> 
                    Comprobar elección
                </button>
            </div>
            {mensaje && <p>{mensaje}</p>}
        </div>
    );
}

export default AdivinarNombre;