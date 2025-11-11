import {useState} from "react";

export default function Automobili() {
    const [brand, setBrand] = useState("");
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const getCars = async () => {
        if(!brand.trim()) {
            setError("Unesi marku automobila");
            return;
        }
        setLoading(true);
        setError("");
        setCars([]);

        try {
            const response = await fetch(`/api/carsServer?brand=${brand}`, {cache: "no-store"});
            const data = await response.json();
            if(!response.ok) {
                setError(data.message);
                return;
            }
            setCars(data);
        } catch (error) {
            setError("Greška u komunikaciji sa serverom");
        }
        setLoading(false);
    }
    return (
        <>
        <h3>Pretraga automobila po marki</h3>
            <input type="text" placeholder="Pretraga automobila" value={brand}
            onChange={(e) => setBrand(e.target.value)}/>
            <button onClick={getCars}>Pretraži</button>

            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}

            {cars.length > 0 && (
                <ul>
                    {cars.map((car, index) => (
                        <li key={index}>{car.brand} {car.model} ({car.year})</li>
                    ))}
                </ul>
            )}

            </>
    )
}