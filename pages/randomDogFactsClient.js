"use client"

import {useState} from "react";

export default function DogClient() {
    const [fact, setFact] = useState("");
    const [img, setImg] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const getDog = async () => {
        setLoading(true);
        setError("");
        setFact("");
        setImg("");

        try {
            const response = await fetch("/api/randomDogFactsServer");
            const data = await response.json();

            if(!response.ok) throw new Error(data.error || "Greška prilikom fetchovanja");
            setFact(data.fact);
            setImg(data.img);
        } catch (error) {
            console.error(error);
            setError("Došlo je do greške");
        }
        setLoading(false);
    };

    return (
        <>
        <h3>Dog facts</h3>
            <button onClick={getDog}>Get Dog</button>
            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            {fact && <p>{fact}</p>}
            {img && <img src={img} alt="Dog" width={300} />}
        </>
    )
}