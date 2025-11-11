import {useState} from "react";

export default function PokemonClient() {
    const [pokemonName, setPokemonName] = useState("");
    const [pokemonImg, setPokemonImg] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const getPokemon = async () => {
        setLoading(true);
        setPokemonName("");
        setPokemonImg("");
        setError("");

        try {
            const response = await fetch("api/pokemonServer");
            const data = await response.json();

            if(!response.ok) throw new Error("Greška prilikom fetchovanja");

            setPokemonName(data.name);
            setPokemonImg(data.img);
        } catch (error) {
            console.error(error);
            setError("Došlo je do greške pri dohvatu pokemona");
        }
        setLoading(false);
    };

    return (
        <>
        <h3>Nasumični Pokemon</h3>
            <button onClick={getPokemon}>Pokemoni</button>
            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            {pokemonName && (
                <div>
                    <p>Ime: {pokemonName}</p>
                    {pokemonImg && <img src={pokemonImg} alt={pokemonName} />}
                </div>
            )}
        </>
    )
}