export default async function handler(req, res) {
    try {
        const factRes = await fetch("https://dogapi.dog/api/facts");
        if (!factRes.ok) throw new Error("Facts not found");
        const factData = await factRes.json();

        const imgRes = await fetch("https://dog.ceo/api/breeds/image/random");
        if (!imgRes.ok) throw new Error("Image not found");
        const imgData = await imgRes.json();

        res.status(200).json({
            fact: factData.facts[0],
            img: imgData.message,
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Došlo je do greške"});
    }
}