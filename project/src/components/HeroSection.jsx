function HeroSection() {
  return (
    <div
      className="relative h-[80vh] bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1500&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      <div className="relative text-center text-white max-w-2xl">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Jelajahi Keindahan Nusantara
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Temukan destinasi terbaik dari Sabang sampai Merauke dan rasakan
          pesona Indonesia!
        </p>
        <a
          href="/destinasi"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-semibold shadow-lg transition-all duration-300"
        >
          Lihat Destinasi
        </a>
      </div>
    </div>
  );
}

export default HeroSection;
