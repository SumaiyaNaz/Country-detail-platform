import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Detail = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const [country, setCountry] = useState(null);

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${name}?fullText=true`)
      .then((res) => res.json())
      .then((data) => setCountry(data[0]));
  }, [name]);

  if (!country)
    return (
      <div className="text-center py-40 font-black text-[#e6a835] animate-pulse uppercase tracking-widest">
        Loading Data...
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-700">
      <button
        onClick={() => navigate(-1)}
        className="mb-8 text-[10px] font-black tracking-widest text-[#071011] bg-white border border-gray-200 px-6 py-3 hover:bg-[#071011] hover:text-white transition-all shadow-sm"
      >
        ← BACK TO DATABASE
      </button>

      <div className="bg-white border-t-8 border-[#071011] shadow-2xl flex flex-col lg:flex-row">
        <div className="lg:w-1/2 p-10 bg-gray-50 flex items-center justify-center border-r border-gray-100">
          <img
            src={country.flags.svg}
            className="w-full h-auto shadow-2xl"
            alt=""
          />
        </div>
        <div className="lg:w-1/2 p-10 lg:p-16 space-y-12">
          <header className="space-y-2 border-l-4 border-[#e6a835] pl-6">
            <h1 className="text-5xl font-black text-[#071011] uppercase tracking-tighter leading-none">
              {country.name.common}
            </h1>
            <p className="text-[#91a0aa] font-bold text-xs uppercase tracking-[0.3em]">
              {country.name.official}
            </p>
          </header>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-8">
            <InfoPoint
              label="Coordinate Capital"
              value={country.capital?.[0]}
            />
            <InfoPoint label="Continental Sector" value={country.region} />
            <InfoPoint
              label="Monetary Unit"
              value={Object.values(country.currencies || {})[0]?.name}
            />
            <InfoPoint
              label="Registry Population"
              value={country.population.toLocaleString()}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoPoint = ({ label, value }) => (
  <div className="space-y-1">
    <p className="text-[9px] font-black text-[#e6a835] uppercase tracking-widest">
      {label}
    </p>
    <p className="text-lg font-bold text-[#071011] uppercase tracking-tight">
      {value || "UNSPECIFIED"}
    </p>
  </div>
);

export default Detail;