import Link from "next/link";

export default function Home() {
    return (
        <div>
            <h1>Welcome to Next.js</h1>
            <p>This is first page</p>

            <ul>
                <li><Link href="/booksClientPage">Prikaži knjige</Link></li>
                <li><Link href="/randomDogFactsClient">Random Dog Facts</Link></li>
                <li><Link href="/receptiClient">Recepti</Link></li>
                <li><Link href="/pokemonClient">Pokemoni</Link></li>
                <li><Link href="/carsClient">Automobili</Link></li>
            </ul>

        </div>
    )
}