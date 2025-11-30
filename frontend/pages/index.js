// frontend/pages/index.js
import { useEffect, useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    // fetch root backend message
    fetch("http://localhost:5000")
      .then((r) => r.text())
      .then(setMessage)
      .catch((e) => setMessage("Could not reach backend"));

    // fetch restaurants endpoint
    fetch("http://localhost:5000/api/restaurants")
      .then((r) => r.json())
      .then(setRestaurants)
      .catch(() => setRestaurants([]));
  }, []);

  return (
    <main style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1>Riyadh Restaurant AI — Frontend</h1>
      <p>Backend says: <strong>{message}</strong></p>

      <h2>Sample restaurants from backend:</h2>
      <ul>
        {restaurants.map((r) => (
          <li key={r.id}>
            {r.name} — {r.cuisine.join(", ")} — ⭐ {r.rating}
          </li>
        ))}
      </ul>
    </main>
  );
}