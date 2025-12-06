import React from "react";
import dukan from "../assets/about/dukan.webp"; 
import { Download, Play } from "lucide-react";

function ProgramHighlight() {
  return (
    <section className="w-full flex justify-center px-4 py-10 bg-black">
      {/* Outer container with yellow gradient background */}
      <div
        className="w-full max-w-6xl rounded-3xl overflow-hidden 
                   bg-gradient-to-r from-[#c79a12] via-[#e2b63a] to-[#a77f0f] 
                   shadow-2xl relative animate-fadeIn"
      >
        <div className="flex flex-col lg:flex-row w-full h-full">

          {/* LEFT IMAGE BLOCK */}
          <div className="relative flex-1 min-h-[280px] lg:min-h-[400px] overflow-hidden">

            <img
              src={dukan}
              alt="Sah Traders - products"
              className="w-full h-full object-cover object-center 
                         animate-slideInLeft"
            />
          </div>

          {/* RIGHT CONTENT BLOCK */}
          <div
            className="flex-1 bg-black/50 backdrop-blur-xl px-6 lg:px-10 py-10 
                       text-white animate-slideInRight"
          >
            <h1 className="text-2xl lg:text-3xl font-semibold leading-tight">
              SAH Traders — Wholesale Imitation Accessories & Mild Steel Chains
            </h1>

            <p className="mt-4 text-white/85 text-sm lg:text-base leading-relaxed">
              Based in Mumbai, Maharashtra, <strong>SAH Traders</strong> is a
              trusted wholesaler of <strong>imitation accessories</strong> and
              <strong>mild steel chains</strong>. We supply bulk quantities to
              retailers, exporters and manufacturers with competitive pricing,
              prompt dispatch and dependable trade relationships across India.
            </p>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs lg:text-sm">
              <div className="space-y-1">
                <div className="font-medium">Nature of Business</div>
                <div className="text-white/80">Trader - Wholesaler / Distributor</div>
              </div>

              <div className="space-y-1">
                <div className="font-medium">Legal Status</div>
                <div className="text-white/80">Proprietorship</div>
              </div>

              <div className="space-y-1">
                <div className="font-medium">Annual Turnover</div>
                <div className="text-white/80">₹0 - ₹40 Lakh</div>
              </div>

              <div className="space-y-1">
                <div className="font-medium">GST</div>
                <div className="text-white/80">27AXWPS2215E1Z7 · Reg. 01‑Jul‑2017</div>
              </div>
            </div>

                        

            <p className="mt-4 text-xs text-white/60">
              Need custom packing, bulk pricing or export enquiries? Contact us
              via the IndiaMART listing for quick response.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProgramHighlight;
