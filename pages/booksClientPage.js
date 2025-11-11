import {useEffect, useState} from "react";

export default function BooksClient() {
    const [titles, setTitles] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await fetch("/api/booksServerPage");
                const data = await response.json();

                if(!response.ok) {
                    setError(data.message);
                    return;
                }
                setTitles(data);
            } catch (error) {
                console.error(error);
                setError("Došlo je do greške pri komunikaciji sa serverom");
            }
        };
        fetchBooks();
    }, [])

    return (
        <div>
            <h2>Books</h2>
            {error && <p>{error}</p>}
            <ul>
                {titles.map((title, i) => (
                    <li key={i}>{title}</li>
                ))}
            </ul>
        </div>
    );
}


