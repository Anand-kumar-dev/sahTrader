import React from "react";

function Home() {
  return (
    <main className="flex flex-col items-center justify-center h-full w-full px-6 text-white text-center">
      {/* Heading */}
      <h1 className="text-3xl pt-50 sm:text-4xl md:text-5xl lg:text-[.2rem] font-light max-w-4xl leading-snug">
        <span className="text-[#ffcc3f] font-semibold">Wholesaler</span> of
        imitation accessories & mild steel chains
      </h1>

      {/* Subheading */}
      <p className="text-lg sm:text-xl md:text-2xl mt-6 text-white/70 tracking-wide">
        Based in Mumbai, Maharashtra
      </p>
    </main>
  );
}

export default Home;
