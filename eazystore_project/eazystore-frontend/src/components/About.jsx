import React from "react";
import PageTitle from "./PageTitle";

export default function About() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-14 font-primary">
      <PageTitle title="About Us" />

      {/* Intro Section */}
      <div className="mt-10 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-xl">
        <p className="text-lg leading-7 text-gray-300">
          <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-500">
            Eazy Sticker Store
          </span>{" "}
          is an initiative by{" "}
          <span className="font-semibold text-indigo-400">
            Designs by EazyBytes
          </span>
          , focused on delivering premium-quality stickers and posters crafted
          for creativity lovers.
        </p>
      </div>

      {/* Why Choose Us */}
      <h2 className="mt-14 mb-8 text-3xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-500">
        Why Choose Us?
      </h2>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Card */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:scale-[1.02] transition">
          <h3 className="text-xl font-semibold text-indigo-400 mb-2">
            Premium Quality
          </h3>
          <p className="text-gray-300 leading-6">
            Every sticker is produced using high-grade vinyl materials ensuring
            long-lasting durability and superior finish.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:scale-[1.02] transition">
          <h3 className="text-xl font-semibold text-indigo-400 mb-2">
            Product Innovation
          </h3>
          <p className="text-gray-300 leading-6">
            Designed with scratch resistance and weather-proof lamination, our
            stickers protect your gadgets while enhancing their style.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:scale-[1.02] transition">
          <h3 className="text-xl font-semibold text-indigo-400 mb-2">
            Excellent Service
          </h3>
          <p className="text-gray-300 leading-6">
            We prioritize customer satisfaction and ensure a seamless shopping
            experience from browsing to delivery.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:scale-[1.02] transition">
          <h3 className="text-xl font-semibold text-indigo-400 mb-2">
            Designs You’ll Love
          </h3>
          <p className="text-gray-300 leading-6">
            With 1000+ creative designs ranging from funny to artistic, our
            catalog continues to grow every month.
          </p>
        </div>
      </div>
    </div>
  );
}
