export default async function handler(req, res) {
    try {
        res.setHeader('Cache-Control', 'no-store');

        const cars = [
            { brand: "Audi", model: "A4", year: 2021 },
            { brand: "Audi", model: "Q7", year: 2023 },
            { brand: "BMW", model: "320i", year: 2020 },
            { brand: "BMW", model: "X5", year: 2022 },
            { brand: "Mercedes", model: "C-Class", year: 2019 },
            { brand: "Mercedes", model: "E-Class", year: 2021 },
            { brand: "Toyota", model: "Corolla", year: 2022 },
            { brand: "Toyota", model: "Camry", year: 2021 },
            { brand: "Volkswagen", model: "Golf", year: 2020 },
            { brand: "Volkswagen", model: "Passat", year: 2021 },
        ]

        const { brand } = req.query;

        if(!brand) { return res.status(404).json({message: "Unesi marku automobila"}); }

        const filtered = cars.filter((car) => car.brand.toLowerCase()
            .includes(brand.toLowerCase()));

        if(filtered.length === 0){
            return res.status(400).json({message: "Nema rezultata za tu marku"});
        }
        res.status(200).json(filtered);
    } catch (error) {
        console.log("Greška u API-ju:", error);
        res.status(500).json({message: "Greška na serveru"});
    }
}