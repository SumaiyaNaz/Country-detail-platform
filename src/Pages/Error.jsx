import { Link, useRouteError, useNavigate } from "react-router-dom";

const Error = () => {
  const error = useRouteError();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f4f7f8] flex items-center justify-center p-4 sm:p-6 font-sans">
      <div className="w-full max-w-2xl bg-white shadow-2xl border-t-8 border-[#071011] flex flex-col">
        <div className="px-6 py-12 sm:p-16 text-center flex flex-col items-center">
          <div className="relative mb-8">
            <h1 className="text-[25vw] sm:text-[10rem] md:text-[12rem] font-black text-[#071011] leading-none opacity-12 select-none">
              404
            </h1>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xl sm:text-3xl font-black text-[#e6a835] tracking-[0.3em] sm:tracking-[0.5em] uppercase text-center px-2">
                Lost Sector
              </span>
            </div>
          </div>

          <div className="space-y-4 mb-10">
            <h2 className="text-xl sm:text-2xl font-black text-[#071011] uppercase tracking-tighter">
              Coordinate Data Not Found
            </h2>
            <p className="text-[#91a0aa] text-sm sm:text-base font-medium max-w-xs sm:max-w-md mx-auto leading-relaxed">
              The territory or archive you are attempting to access is either
              restricted or does not exist in our global registry.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <button
              onClick={() => navigate(-1)}
              className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-[#071011] text-[#071011] font-black text-[10px] sm:text-xs tracking-widest uppercase hover:bg-[#071011] hover:text-white transition-all active:scale-95"
            >
              ← Previous Page
            </button>

            <Link
              to="/"
              className="w-full sm:w-auto px-8 py-4 bg-[#e6a835] text-[#071011] font-black text-[10px] sm:text-xs tracking-widest uppercase hover:bg-[#071011] hover:text-[#e6a835] transition-all shadow-lg active:scale-95 text-center"
            >
              Return to Home Page
            </Link>
          </div>
        </div>

        <div className="bg-[#071011] p-4 text-center">
          <p className="text-[8px] sm:text-[9px] font-bold text-[#91a0aa] tracking-[0.2em] uppercase">
            System Status: <span className="text-[#e6a835]">Secure</span> |
            Trace ID: {error?.statusText || "E-404-X"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Error;
