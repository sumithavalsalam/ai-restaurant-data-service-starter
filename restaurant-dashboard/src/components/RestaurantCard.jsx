// src/components/RestaurantCard.jsx
import { Link } from "react-router-dom";

export default function RestaurantCard({ restaurant }) {
  return (
    <div className="restaurant-card">
      <h3>{restaurant.name}</h3>
      <p>{restaurant.address}</p>

      <Link to={`/restaurants/${restaurant.id}`} className="btn btn-success">
        View Details →
      </Link>
    </div>
  );
}