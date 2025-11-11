export default async function handler(req, res) {
    try {
        const randomId = Math.floor(Math.random() * 151) + 1;
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
        if (!response.ok) {throw new Error("Nisam mogao da nađem pokemon data")}

        const data = await response.json();

        res.status(200).json({
            name: data.name,
            img: data.sprites.front_default,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Došlo je do greške pri dohvatu pokemona"});
    }
}