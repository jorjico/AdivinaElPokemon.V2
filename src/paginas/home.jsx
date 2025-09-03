import '../theme/Home.css'
import { Link } from "react-router-dom";
import useMaxNumberPokemon from "../hooks/useMaxNumberPokemon";


function Home() {
    const {maxNumberPokemon, error} = useMaxNumberPokemon();

    if (error) {
        return (
            <div className="home">
                <p>Estamos solucionando unos problemas técnicos, vuelve a probar más tarde...</p>
                <img className="errorGif" src="/ArreglandoError.gif" alt="Clefairy solucionando el error" />
            </div>
        );
    }

    return (
        <>
            <div className="home">
                <h1>Juego: Adivinar el Pokémon</h1>
                <p>Actualmente hay <span className="ColorRed">{maxNumberPokemon}</span> Pokémons registrados en nuestra Pokédex, ¿serás capaz de averiguar el elegido?
                </p>
                <Link to="/AdivinaElPokemon">
                    <img className="main-img" src="/QuienEsEsePokemon.jpg" alt="Imagen de ¿Quién es ese Pokémon?" />
                </Link>
            </div>
        </>
    );
}

export default Home;