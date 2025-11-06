import React, { useState } from "react";
import HeroSection from "../components/HeroSection";
import CardWisata from "../components/CardWisata";

import pantaiKuta from "../assets/PantaiKuta.jpg";
import bromo from "../assets/Bromo.jpg";
import rajaampat from "../assets/RajaAmpat.jpg";
import danauToba from "../assets/DanauToba.jpg";

function Home() {
  // 🧭 Data wisata
  const dataWisata = [
    {
      image: pantaiKuta,
      title: "Pantai Kuta",
      location: "Bali",
      description:
        "Salah satu pantai paling terkenal di Indonesia dengan pasir putih dan pemandangan matahari terbenam yang indah.",
    },
    {
      image: danauToba,
      title: "Danau Toba",
      location: "Sumatera Utara",
      description:
        "Danau vulkanik terbesar di dunia dengan pemandangan menakjubkan dan Pulau Samosir di tengahnya.",
    },
    {
      image: bromo,
      title: "Gunung Bromo",
      location: "Jawa Timur",
      description:
        "Destinasi wisata alam populer dengan pemandangan kawah dan lautan pasir yang memukau.",
    },
    {
      image: rajaampat,
      title: "Raja Ampat",
      location: "Papua Barat",
      description:
        "Surga bawah laut dengan keanekaragaman hayati laut tertinggi di dunia.",
    },
  ];

  // 🔍 State pencarian
  const [search, setSearch] = useState("");

  // ✨ Filter data berdasarkan pencarian
  const filteredWisata = dataWisata.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <HeroSection />

      {/* 🔍 Search Section */}
      <section className="py-10 text-center px-6 bg-gray-50">
        <h2 className="text-3xl font-bold text-blue-700 mb-4">
          Cari Destinasi Wisata
        </h2>
        <input
          type="text"
          placeholder="Cari berdasarkan nama atau lokasi..."
          className="w-full max-w-md p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      {/* 🏝️ Hasil pencarian */}
      <section className="py-12 text-center px-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">
          Hasil Pencarian
        </h3>

        {filteredWisata.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-items-center">
            {filteredWisata.map((item, index) => (
              <CardWisata
                key={index}
                image={item.image}
                title={item.title}
                location={item.location}
                description={item.description}
              />
            ))}
          </div>
        ) : (
          <p className="text-gray-500">Destinasi tidak ditemukan 😢</p>
        )}
      </section>

      {/* 📜 Tentang */}
      <section className="py-12 text-center px-6">
        <h2 className="text-3xl font-bold text-blue-700 mb-4">
          Tentang Explore Nusantara
        </h2>
        <p className="max-w-2xl mx-auto text-gray-700 text-lg leading-relaxed">
          Explore Nusantara hadir untuk membantu kamu menemukan destinasi wisata
          terbaik di seluruh Indonesia. Dari pantai tropis yang memukau hingga
          pegunungan yang menenangkan, semua bisa kamu jelajahi di sini.
        </p>
      </section>
    </div>
  );
}

export default Home;
