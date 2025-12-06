import React from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

function Contact() {
  return (
    <section className="w-full bg-black text-white py-16 px-4 sm:px-6">

      {/* HEADER */}
      <div className="max-w-5xl mx-auto mb-12 text-center px-2">
        <p className="text-xs uppercase tracking-[0.3em] text-white/40">
          Contact Us
        </p>

        <h1 className="text-2xl sm:text-4xl font-semibold mt-2 leading-tight">
          Reach <span className="text-[#ffcc3f]">SAH Traders</span>
        </h1>

        <p className="text-white/60 text-xs sm:text-base mt-3 px-2">
          For orders, bulk enquiries, or support — connect with us anytime.
        </p>
      </div>

      {/* CONTACT CARD */}
      <div
        className="max-w-3xl mx-auto bg-gradient-to-r from-[#c79a12] via-[#e2b63a] to-[#a77f0f]
                   rounded-3xl shadow-2xl overflow-hidden p-[1px]"
      >
        <div className="bg-black rounded-3xl p-6 sm:p-10">

          {/* ADDRESS */}
          <div className="flex flex-col sm:flex-row items-start gap-4 mb-10">
            <div className="bg-white/10 p-3 rounded-xl flex-shrink-0">
              <MapPin className="text-[#ffcc3f] w-6 h-6" />
            </div>

            <div className="text-sm sm:text-base leading-relaxed">
              <h3 className="text-lg font-semibold text-[#ffcc3f] mb-1">
                Address
              </h3>
              <p className="text-white/70">
                Gala No 8, Tirupati Co Operative Society,<br />
                Near Bus Stop, Appa Pada Road,<br />
                Kurar Village, Malad East,<br />
                Mumbai - 400097, Maharashtra, India
              </p>
            </div>
          </div>

          {/* PHONE */}
          <div className="flex flex-col sm:flex-row items-start gap-4 mb-10">
            <div className="bg-white/10 p-3 rounded-xl flex-shrink-0">
              <Phone className="text-[#ffcc3f] w-6 h-6" />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-[#ffcc3f] mb-1">Phone</h3>
              <p className="text-white/70 text-sm sm:text-base">
                +91 96995 85959
              </p>
            </div>
          </div>

          {/* EMAIL */}
          <div className="flex flex-col sm:flex-row items-start gap-4 mb-10">
            <div className="bg-white/10 p-3 rounded-xl flex-shrink-0">
              <Mail className="text-[#ffcc3f] w-6 h-6" />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-[#ffcc3f] mb-1">Email</h3>
              <p className="text-white/70 text-sm sm:text-base">
                dayasah123@gmail.com
              </p>
            </div>
          </div>

          {/* WORKING HOURS */}
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="bg-white/10 p-3 rounded-xl flex-shrink-0">
              <Clock className="text-[#ffcc3f] w-6 h-6" />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-[#ffcc3f] mb-1">
                Business Hours
              </h3>
              <p className="text-white/70 text-sm sm:text-base">
                10:00 AM – 10:00 PM
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* FOOTER TEXT */}
      <p className="text-center text-white/50 mt-10 text-xs sm:text-sm px-2">
        We aim to respond quickly — reach out for trade enquiries or assistance.
      </p>
    </section>
  );
}

export default Contact;
