import '../theme/PokeballIntentos.css';
import pokeballCerrada from '/pokeballCerrada.png';
import pokeballAbierta from '/pokeballAbierta.png';

function PokeballIntentosRestantes({ intentosFallados, intentosMaximos }) {
    const cerradas = Array.from({ length: intentosMaximos - intentosFallados }, () => pokeballCerrada);
    const abiertas = Array.from({ length: intentosFallados }, () => pokeballAbierta);
    const pokeballs = [...cerradas, ...abiertas];

    return (
        <div className='pokeball-precontainer'>
            <div className="pokeball-container">
                {pokeballs.map((src, index) => (
                    <img key={index} src={src} alt="pokeball" className="pokeball-img" />
                ))}
            </div>
        </div>
    );
}

export default PokeballIntentosRestantes;