import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function MenuPage() {
  const { id } = useParams();
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`http://127.0.0.1:8000/restaurants/${id}/menu`);
        if (!res.ok) throw new Error("Failed to fetch menu");
        const data = await res.json();
        setMenu(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setError("Could not load menu items. Please try again.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-3xl mx-auto px-6 py-8">
        <Link
          to={`/restaurants/${id}`}
          className="text-sm text-blue-600 hover:underline"
        >
          ← Back to restaurant
        </Link>

        <h1 className="mt-4 text-2xl font-bold text-slate-900">Menu</h1>

        {loading && (
          <p className="mt-4 text-slate-500 text-sm">Loading menu…</p>
        )}

        {error && (
          <p className="mt-4 text-red-600 text-sm bg-red-50 border border-red-100 rounded-md px-4 py-2">
            {error}
          </p>
        )}

        {!loading && !error && menu.length === 0 && (
          <p className="mt-4 text-slate-600 text-sm">
            No menu items found for this restaurant.
          </p>
        )}

        <ul className="mt-6 space-y-4">
          {menu.map((item) => (
            <li
              key={item.id}
              className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm flex items-center justify-between"
            >
              <div>
                <p className="font-semibold text-slate-800">
                  {item.item_name}
                </p>
                {item.category && (
                  <p className="text-xs text-slate-500 mt-1">
                    {item.category}
                  </p>
                )}
              </div>
              {item.price && (
                <p className="text-sm font-semibold text-slate-800">
                  ₹{item.price}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}


// import { useParams, Link } from "react-router-dom";
// import { useEffect, useState } from "react";

// export default function MenuPage() {
//   const { id } = useParams();
//   const [menu, setMenu] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch(`http://127.0.0.1:8000/restaurants/${id}/menu`)
//       .then((res) => res.json())
//       .then((data) => {
//         setMenu(data);
//         setLoading(false);
//       });
//   }, [id]);

//   if (loading) return <p className="p-10">Loading menu…</p>;

//   return (
//     <div className="max-w-3xl mx-auto py-10 px-4">
//       <h1 className="text-2xl font-bold mb-6 text-gray-800">Menu</h1>

//       {menu.length === 0 ? (
//         <p className="text-gray-600">No menu items found.</p>
//       ) : (
//         <ul className="space-y-4">
//           {menu.map((item) => (
//             <li
//               key={item.id}
//               className="border rounded-lg p-4 shadow-sm hover:shadow-md transition"
//             >
//               <p className="text-lg font-semibold">{item.item_name}</p>
//               <p className="text-gray-700">₹{item.price}</p>
//               <p className="text-sm text-gray-500">{item.category}</p>
//             </li>
//           ))}
//         </ul>
//       )}

//       <Link
//         to={`/restaurants/${id}`}
//         className="text-gray-700 underline mt-6 block"
//       >
//         ← Back
//       </Link>
//     </div>
//   );
// }