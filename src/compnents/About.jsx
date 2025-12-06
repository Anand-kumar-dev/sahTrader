import React from "react";
import daya from "../assets/about/daya.jpg";
import gan from "../assets/about/gan.jpeg";
function About() {
  return (
    <section className="w-full bg-black text-white py-16 px-6">
      {/* HEADER */}
      <div className="max-w-7xl mx-auto mb-10">
        <p className="text-xs uppercase tracking-[0.3em] text-white/40">
          About Us
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold mt-2">
          SAH Traders —<span className="text-[#ffcc3f]"> Meet the Owner's</span>
        </h1>
      </div>

      
      

      {/* ========================== */}
      {/*  IMAGE 1 + TEXT ROW       */}
      {/* ========================== */}

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
        {/* IMAGE */}
        <div>
          <img
            src={daya}
            alt="Imitation Accessories"
            className="rounded-2xl w-full h-[300px] object-cover border border-white/10
                       hover:scale-105 transition-all duration-700"
          />
        </div>

        {/* TEXT ABOUT IMAGE */}
        <div className="flex flex-col justify-center">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-3 text-[#ffcc3f]">
            Daya Shankar
          </h2>

          <p className="text-white/80 text-sm sm:text-base leading-relaxed">
            Handling the business since 2016, he has steadily expanded SAH
            Traders from a small local supplier into a trusted wholesale partner
            for imitation accessories and raw materials across India. Through
            consistent hard work, reliable relationships, and a strong
            understanding of market demand, he has guided the business toward
            continuous growth, wider product variety, and a larger customer
            network. His dedication and experience have played a key role in
            shaping the company’s success.
          </p>
        </div>
      </div>

      {/* ========================== */}
      {/*  IMAGE 2 + TEXT ROW       */}
      {/* ========================== */}

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* TEXT ABOUT IMAGE */}
        <div className="flex flex-col justify-center order-2 lg:order-1">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-3 text-[#ffcc3f]">
            Ganesh shankar
          </h2>

          <p className="text-white/80 text-sm sm:text-base leading-relaxed">
            Ganesh Shankar has been actively involved in strengthening the
            business operations, supporting daily workflows, and helping
            maintain strong relationships with customers and suppliers. With a
            practical understanding of the market and strong problem-solving
            skills, he contributes significantly to the smooth functioning and
            steady growth of SAH Traders.
          </p>
        </div>

        {/* IMAGE */}
        <div className="order-1 lg:order-2">
          <img
            src={gan}
            alt="Chains & Raw Material"
            className="rounded-2xl w-full h-[300px] object-cover border border-white/10
                       hover:scale-105 transition-all duration-700"
          />
        </div>
      </div>
    </section>
  );
}

export default About;
