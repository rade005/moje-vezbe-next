export default async function handler(req, res) {
    try {
        const response = await fetch("https://openlibrary.org/subjects/fantasy.json?limit=7");
        if (!response.ok) throw new Error("Failed to fetch books");
        const data = await response.json();
        const titles = data.works.map((book) => book.title);

        res.status(200).json(titles);
    } catch (error) {
        console.error("Greška u API-ju:", error);
        res.status(500).json({ message: "Greška na serveru" });

    }
}


