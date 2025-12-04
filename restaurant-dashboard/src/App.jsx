import { Routes, Route, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import RestaurantPage from "./pages/RestaurantPage";
import MenuPage from "./pages/MenuPage";

function HomePage() {
  const [restaurants, setRestaurants] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Load restaurants from backend
  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("http://127.0.0.1:8000/restaurants");
        if (!res.ok) throw new Error("Failed to fetch restaurants");
        const data = await res.json();
        setRestaurants(data);
        setFiltered(data);
      } catch (err) {
        console.error(err);
        setError("Could not load restaurants. Please try again.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // Search filter
  useEffect(() => {
    const q = search.toLowerCase();
    const next = restaurants.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        (r.address && r.address.toLowerCase().includes(q))
    );
    setFiltered(next);
  }, [search, restaurants]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* TOP NAVBAR */}
      <header className="border-b bg-white">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold text-red-600">AI Restaurant</h1>
            <p className="text-sm text-slate-500">
              Smart restaurant data service powered by AI scraping
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-xs text-slate-500">
            <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
            <span>Backend: FastAPI · DB: Supabase</span>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-5xl mx-auto px-6 py-6">
        {/* Header + Search */}
        <section className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-800">
              Restaurant Dashboard
            </h2>
            <p className="text-sm text-slate-500">
              Browse restaurants and quickly view their details and menus.
            </p>
          </div>

          <div className="flex gap-3 w-full md:w-auto">
            <input
              type="text"
              placeholder="Search by name or address…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 md:w-72 rounded-full border border-slate-300 px-4 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>
        </section>

        {/* Loading / error states */}
        {loading && (
          <p className="text-slate-500 text-sm">Loading restaurants…</p>
        )}

        {error && (
          <p className="text-red-600 text-sm mb-4 bg-red-50 border border-red-100 rounded-md px-4 py-2">
            {error}
          </p>
        )}

        {!loading && !error && filtered.length === 0 && (
          <p className="text-slate-500 text-sm">
            No restaurants match your search.
          </p>
        )}

        {/* Restaurant cards */}
        <div className="space-y-4">
          {filtered.map((r) => (
            <article
              key={r.id}
              className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <h3 className="text-lg font-semibold text-slate-800">
                  {r.name}
                </h3>
                <p className="text-sm text-slate-600">{r.address}</p>
              </div>
              <div className="flex gap-3 mt-2 md:mt-0">
                <Link
                  to={`/restaurants/${r.id}`}
                  className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600"
                >
                  View Details →
                </Link>
                <Link
                  to={`/restaurants/${r.id}/menu`}
                  className="inline-flex items-center justify-center rounded-full bg-blue-500 px-4 py-2 text-sm font-medium text-white hover:bg-blue-600"
                >
                  View Menu →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/restaurants/:id" element={<RestaurantPage />} />
      <Route path="/restaurants/:id/menu" element={<MenuPage />} />
    </Routes>
  );
}


// import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
// import { useEffect, useState } from "react";
// import RestaurantPage from "./pages/RestaurantPage";
// import MenuPage from "./pages/MenuPage";
// import Navbar from "./components/Navbar";

// function HomePage() {
//   const [restaurants, setRestaurants] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch("http://127.0.0.1:8000/restaurants")
//       .then((res) => res.json())
//       .then((data) => {
//         setRestaurants(data);
//         setLoading(false);
//       });
//   }, []);

//   return (
//     <div className="max-w-4xl mx-auto px-6 py-6">
//       <h2 className="text-xl font-semibold text-gray-700 mb-4">
//         Restaurant Dashboard
//       </h2>

//       {loading ? (
//         <p className="text-gray-600">Loading…</p>
//       ) : (
//         restaurants.map((r) => (
//           <div
//             key={r.id}
//             className="bg-white shadow-md p-6 rounded-xl mb-6 border border-gray-200 hover:shadow-lg transition"
//           >
//             <h2 className="text-xl font-semibold text-gray-800">{r.name}</h2>
//             <p className="text-gray-600 mt-1">{r.address}</p>

//             <div className="flex gap-4 mt-4">
//               <Link
//                 to={`/restaurants/${r.id}`}
//                 className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
//               >
//                 View Details →
//               </Link>

//               <Link
//                 to={`/restaurants/${r.id}/menu`}
//                 className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
//               >
//                 View Menu →
//               </Link>
//             </div>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Navbar /> {/* ⭐ Beautiful header */}
//       <Routes>
//         <Route path="/" element={<HomePage />} />
//         <Route path="/restaurants/:id" element={<RestaurantPage />} />
//         <Route path="/restaurants/:id/menu" element={<MenuPage />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }