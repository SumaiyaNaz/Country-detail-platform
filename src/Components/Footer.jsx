import React from "react";

const Footer = () => {
  return (
    <>
      <footer className="bg-[#071011] text-[#91a0aa] py-10 mt-auto border-t border-[#91a0aa]/20">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-white font-bold tracking-widest uppercase text-sm">
              GEOMETRIC DATA
            </h3>
            <p className="text-[9px] uppercase tracking-widest opacity-50 mt-1">
              Satellite Precision System
            </p>
          </div>
          <p className="text-[10px] font-black uppercase tracking-[0.3em]">
            © 2026 GEOMETRIC SYSTEMS LTD.
          </p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
