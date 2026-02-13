import { useOutletContext, Link } from "react-router-dom";
import { useState } from "react";

const Home = () => {
  const { countries, search, region, loading } = useOutletContext();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 80;

  // Filtering Logic
  const filtered = countries.filter((c) => {
    const matchesSearch = c.name.common
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesRegion = region === "All" || c.region === region;
    return matchesSearch && matchesRegion;
  });

  const currentItems = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );
  const totalPages = Math.min(3, Math.ceil(filtered.length / itemsPerPage));

  if (loading)
    return (
      <div className="flex flex-col items-center justify-center py-40 space-y-4">
        <div className="w-12 h-12 border-4 border-[#e6a835] border-t-transparent rounded-full animate-spin"></div>
        <div className="font-black text-[#071011] tracking-[0.4em] animate-pulse uppercase text-xs">
          Loading Data...
        </div>
      </div>
    );

  // ERROR/EMPTY STATE MESSAGE
  if (filtered.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 bg-[#071011] rounded-full flex items-center justify-center mb-6 shadow-xl border-2 border-[#e6a835]">
          <span className="text-4xl">📡</span>
        </div>
        <h2 className="text-2xl font-black text-[#071011] uppercase tracking-tighter">
          No Country Found
        </h2>
        <p className="text-[#91a0aa] font-bold text-sm mt-2 max-w-xs uppercase tracking-widest leading-relaxed">
          The country name <span className="text-[#e6a835]">"{search}"</span>{" "}
          does not match any coordinates in our{" "}
          {region === "All" ? "Global" : region} registry.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="mt-8 px-6 py-3 bg-[#071011] text-[#e6a835] font-black text-[10px] tracking-[0.3em] uppercase hover:bg-[#e6a835] hover:text-[#071011] transition-all shadow-lg"
        >
          Go To Home Page
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        {currentItems.map((c) => (
          <Link to={`/country/${c.name.common}`} key={c.cca3} className="group">
            <div
              className="bg-white relative h-full flex flex-col border border-gray-100 shadow-sm transition-all duration-500 ease-out 
                            group-hover:-translate-y-3 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] group-hover:border-[#e6a835]"
            >
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={c.flags.svg}
                  alt={c.name.common}
                  className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#071011]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="h-1 bg-[#e6a835] w-0 group-hover:w-full transition-all duration-500" />

              <div className="p-5 -grow bg-white">
                <div className="space-y-1">
                  <h3 className="font-black text-[12px] uppercase text-[#071011] tracking-widest leading-tight group-hover:text-[#e6a835] transition-colors">
                    {c.name.common}
                  </h3>
                  <p className="text-[9px] font-bold text-[#91a0aa] uppercase tracking-[0.2em]">
                    Sector: {c.region}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-50 flex justify-between items-center">
                  <div className="space-y-0.5">
                    <p className="text-[8px] font-black text-[#91a0aa] uppercase">
                      Population
                    </p>
                    <p className="text-[11px] font-bold text-[#071011]">
                      {c.population.toLocaleString()}
                    </p>
                  </div>
                  <div className="w-6 h-6 rounded-full border border-gray-100 flex items-center justify-center group-hover:bg-[#e6a835] group-hover:border-[#e6a835] transition-all">
                    <span className="text-[10px] group-hover:text-[#071011] group-hover:font-bold">
                      →
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 pt-10">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setCurrentPage(i + 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`w-12 h-12 text-[10px] font-black tracking-tighter transition-all duration-300
                ${
                  currentPage === i + 1
                    ? "bg-[#071011] text-[#e6a835] border-b-4 border-[#e6a835] shadow-xl hover:border-2"
                    : "bg-white border border-gray-200 text-[#91a0aa] hover:border-[#071011] hover:text-[#071011] hover:border-2"
                }`}
            >
              0{i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
