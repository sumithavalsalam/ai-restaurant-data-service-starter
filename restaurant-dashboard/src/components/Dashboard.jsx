import { useState, useEffect } from "react";

export default function Dashboard() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8000/restaurants")   // we'll create this API next
      .then(res => res.json())
      .then(data => {
        setRestaurants(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading…</p>;

  return (
    <div>
      <h2>Restaurants</h2>
      {restaurants.map(r => (
        <div key={r.id} style={{
          padding: "12px",
          margin: "8px 0",
          border: "1px solid #ddd",
          borderRadius: "8px"
        }}>
          <h3>{r.name}</h3>
          <p><b>Address:</b> {r.address}</p>
          <p><b>Zipcode:</b> {r.zipcode}</p>
          <p><b>Rating:</b> {r.rating}</p>
        </div>
      ))}
    </div>
  );
}