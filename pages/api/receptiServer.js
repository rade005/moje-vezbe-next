export default async function handler(req, res) {
    try {
        const response = await fetch("https://www.themealdb.com/api/json/v1/1/random.php");
        const data = await response.json();
        res.status(200).json(data.meals[0]);
    } catch (error) {
        res.status(500).json({message: "Greška pri dohvatanju recepta"});
    }
}