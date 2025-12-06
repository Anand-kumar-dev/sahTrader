// src/components/ProductSlider.jsx (or inside your page if you prefer)
import { ChartLine } from "lucide-react";
import React, { useRef } from "react";

import broochImg from "../assets/products/chain.jpg";
import circle from "../assets/products/circl.jpg";
import earraw from "../assets/products/earraw.jpg";
import earing from "../assets/products/earing.jpg";
import mildchain from "../assets/products/mildchain.jpg";
import piece from "../assets/products/piece.jpg";
import ring from "../assets/products/ring.jpg";
import broach from "../assets/products/broach.jpg";

const products = [
  {
    id: 1,
    title: "Imitation Accessories",
    img: broochImg,
  },
  {
    id: 2,
    title: "Earing set",
    img: earing,
  },
  {
    id: 3,
    title: "Brooch Raw material",
    img: circle,
  },
  {
    id: 4,
    title: "Earing Raw material",
    img: earraw,
  },
  {
    id: 5,
    title: "Designer Brooch Raw Material",
    img: broach,
  },
  {
    id: 6,
    title: "Mild Steel chain",
    img: mildchain,
  },
  {
    id: 7,
    title: "Imitation accessories",
    img: piece,
  },
  {
    id: 8,
    title: "Chandan vatti",
    img: ring,
  },
  // later just keep adding cards here 👆
];

function ProductSlider() {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    if (!sliderRef.current) return;
    const { clientWidth } = sliderRef.current;
    const amount =
      direction === "left" ? -clientWidth * 0.8 : clientWidth * 0.8;

    sliderRef.current.scrollBy({
      left: amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full bg-black mt-50 text-white py-12">
      <div className="max-w-7.5xl mx-auto  px-30">
        {/* Section header */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-white/40">
              Products
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-medium">
              Featured{" "}
              <span className="text-[#ffcc3f]">Imitation Accessories</span>
            </h2>
          </div>

          {/* Desktop arrows */}
          <div className="hidden sm:flex gap-3">
            <button
              onClick={() => scroll("left")}
              className="h-9 w-9 rounded-full border border-white/15 bg-white/5 backdrop-blur
                         flex items-center justify-center text-sm hover:bg-white/10"
            >
              ‹
            </button>
            <button
              onClick={() => scroll("right")}
              className="h-9 w-9 rounded-full border border-white/15 bg-white/5 backdrop-blur
                         flex items-center justify-center text-sm hover:bg-white/10"
            >
              ›
            </button>
          </div>
        </div>

        <div className="relative">
          {/* Gradient edges like IndiaMART */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#050505] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#050505] to-transparent" />

          {/* Slider */}
          <div
            ref={sliderRef}
            className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-3 no-scrollbar"
          >
            {products.map((product) => (
              <article
                key={product.id}
                className="group relative min-w-[260px] sm:min-w-[300px] md:min-w-[340px] lg:min-w-[380px]
             rounded-xl overflow-hidden bg-[#111111] border border-white/5 snap-start shadow-lg"
              >
                {/* IMAGE */}
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={product.img}
                    alt={product.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* GRADIENT OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                {/* TEXT ONLY — BUTTON REMOVED */}
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex flex-col">
                  <h3 className="text-base sm:text-lg md:text-xl font-semibold tracking-wide">
                    {product.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>

          {/* Mobile arrows on top of slider */}
          <div className="sm:hidden pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between px-1">
            <button
              onClick={() => scroll("left")}
              className="pointer-events-auto h-8 w-8 rounded-full border border-white/20 bg-black/50
                         flex items-center justify-center text-xs"
            >
              ‹
            </button>
            <button
              onClick={() => scroll("right")}
              className="pointer-events-auto h-8 w-8 rounded-full border border-white/20 bg-black/50
                         flex items-center justify-center text-xs"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductSlider;
