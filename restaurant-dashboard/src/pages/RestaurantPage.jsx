import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function RestaurantPage() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`http://127.0.0.1:8000/restaurants/${id}`);
        if (!res.ok) throw new Error("Failed to fetch restaurant");
        const data = await res.json();
        setRestaurant(data);
      } catch (err) {
        console.error(err);
        setError("Could not load restaurant. Please try again.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-500 text-sm">Loading restaurant…</p>
      </div>
    );
  }

  if (error || !restaurant) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4">
        <p className="text-red-600 mb-4">{error || "Restaurant not found."}</p>
        <Link to="/" className="text-blue-600 hover:underline">
          ← Back to dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-3xl mx-auto px-6 py-8">
        <Link to="/" className="text-sm text-blue-600 hover:underline">
          ← Back to dashboard
        </Link>

        <h1 className="mt-4 text-3xl font-bold text-slate-900">
          {restaurant.name}
        </h1>

        <p className="mt-2 text-slate-700">
          <span className="font-semibold">Address:</span> {restaurant.address}
        </p>

        {restaurant.website && (
          <a
            href={restaurant.website}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center mt-6 px-5 py-2.5 rounded-full bg-blue-500 text-white text-sm font-medium hover:bg-blue-600"
          >
            Visit Website →
          </a>
        )}

        <div className="mt-6">
          <Link
            to={`/restaurants/${id}/menu`}
            className="inline-flex items-center px-4 py-2 rounded-full border border-slate-300 text-sm text-slate-700 hover:bg-slate-100"
          >
            View Menu →
          </Link>
        </div>
      </div>
    </div>
   );
}

// import { useParams, Link } from "react-router-dom";
// import { useEffect, useState } from "react";

// export default function RestaurantPage() {
//   const { id } = useParams();
//   const [restaurant, setRestaurant] = useState(null);

//   useEffect(() => {
//     fetch("http://127.0.0.1:8000/restaurants")
//       .then((res) => res.json())
//       .then((data) => {
//         setRestaurant(data.find((r) => String(r.id) === id));
//       });
//   }, [id]);

//   if (!restaurant)
//     return <p className="p-10 text-gray-600">Restaurant not found.</p>;

//   return (
//     <div className="max-w-3xl mx-auto py-10 px-4">
//       <h1 className="text-2xl font-bold text-gray-900 mb-2">
//         {restaurant.name}
//       </h1>

//       <p className="text-gray-700 mb-4">
//         <strong>Address:</strong> {restaurant.address}
//       </p>

//       {restaurant.website && (
//         <a
//           href={restaurant.website}
//           target="_blank"
//           className="inline-block mb-4 text-blue-600 underline"
//         >
//           Visit Website →
//         </a>
//       )}

//       <div>
//         <Link to="/" className="text-gray-700 underline">
//           ← Back
//         </Link>
//       </div>
//     </div>
//   );
// }