import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MdSearch } from "react-icons/md";
import Footer from "./Footer";

const Navbar = ({ children, countries, setSearch, setRegion }) => {
  const [inputValue, setInputValue] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const navigate = useNavigate();
  const suggestionRef = useRef(null);

  // Suggestions Logic
  const suggestions = countries
    .filter((c) =>
      c.name.common.toLowerCase().startsWith(inputValue.toLowerCase()),
    )
    .slice(0, 5);

  const handleSearchChange = (val) => {
    setInputValue(val);
    setSearch(val);
    setShowSuggestions(val.length > 0);
  };

  const selectCountry = (name) => {
    setInputValue(name);
    setSearch(name);
    setShowSuggestions(false);
    navigate(`/country/${name}`);
  };

  // Close suggestions on click outside
  useEffect(() => {
    const handleClick = (e) => {
      if (suggestionRef.current && !suggestionRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f7f8]">
      <nav className="sticky top-0 z-100 bg-[#071011] text-white border-b-2 border-[#e6a835] shadow-2xl">
        <div className="container mx-auto px-4 py-3">
          <div className="flex flex-col lg:flex-row items-center gap-4 lg:gap-8">
            <Link
              to="/"
              className="flex items-center gap-2 shrink-0"
              onClick={() => {
                setInputValue("");
                setSearch("");
              }}
            >
              <div className="w-8 h-8 border border-[#e6a835] flex items-center justify-center rotate-45">
                <span className="text-[#e6a835] font-black -rotate-45 text-xs ">
                  G
                </span>
              </div>
              <span className="text-lg font-bold tracking-widest uppercase">
                Geo<span className="text-[#e6a835]">Metric</span>
              </span>
            </Link>

            <div
              className="flex flex-col md:flex-row w-full gap-2 relative"
              ref={suggestionRef}
            >
              <div className="relative grow">
                <input
                  type="text"
                  value={inputValue}
                  placeholder="ENTER COUNTRY NAME..."
                  className="w-full bg-white/5 border border-[#91a0aa]/30 p-2.5 pl-10 rounded-sm text-[#e6a835] text-xs font-bold focus:bg-white/10 focus:border-[#e6a835] outline-none transition-all"
                  onChange={(e) => handleSearchChange(e.target.value)}
                  onFocus={() =>
                    inputValue.length > 0 && setShowSuggestions(true)
                  }
                />
                <span className="absolute left-3 top-2.5 opacity-40">
                  <MdSearch />
                </span>

                {showSuggestions && suggestions.length > 0 && (
                  <div className="absolute top-full left-0 w-full bg-white text-[#071011] mt-1 shadow-2xl border-t-2 border-[#e6a835] z-110">
                    {suggestions.map((c) => (
                      <div
                        key={c.cca3}
                        onClick={() => selectCountry(c.name.common)}
                        className="p-3 border-b border-gray-100 hover:bg-[#f4f7f8] cursor-pointer flex justify-between items-center transition-colors"
                      >
                        <span className="font-bold text-xs uppercase">
                          {c.name.common}
                        </span>
                        <img
                          src={c.flags.svg}
                          alt=""
                          className="w-6 h-4 object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <select
                className="bg-[#071011] text-[#e6a835] border border-[#91a0aa]/30 p-2.5 rounded-sm text-[10px] font-black uppercase outline-none focus:border-[#e6a835] cursor-pointer"
                onChange={(e) => setRegion(e.target.value)}
              >
                <option value="All">All Sectors</option>
                <option value="Africa">Africa</option>
                <option value="Americas">America</option>
                <option value="Asia">Asia</option>
                <option value="Europe">Europe</option>
                <option value="Oceania">Oceania</option>
              </select>
            </div>
          </div>
        </div>
      </nav>

      <main className="grow container mx-auto px-4 md:px-12 py-10">
        {children} {/* Yeh Outlet render karega */}
      </main>
      <Footer />
    </div>
  );
};

export default Navbar;
