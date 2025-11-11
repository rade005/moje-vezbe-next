"use client"

import {useState} from "react";

export default function Recept() {
    const [meal, setMeal] = useState(null);
    const [loading, setLoading] = useState(false);

    const getMeal = async () => {
        setLoading(true);
        const response = await fetch("api/receptiServer");
        const data = await response.json();
        setMeal(data);
        setLoading(false);
    }
    return (
        <>
            <h2>Nasumičan recept</h2>
            <button onClick={getMeal}>Klikni za recept</button>
            {loading && <p>Loading...</p>}
            {meal && (
                <div>
                    <p><b>Naziv:</b> {meal.strMeal}</p>
                    <p><b>Kategorija:</b> {meal.strCategory}</p>
                    <p><b>Zemlja porekla:</b> {meal.strArea}</p>
                </div>
            )}
        </>
    )
}