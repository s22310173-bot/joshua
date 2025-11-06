function Tentang() {
  return (
    <div className="py-16 px-6 max-w-4xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-blue-700 mb-6">
        Tentang Explore Nusantara
      </h2>
      <p className="text-gray-700 text-lg leading-relaxed mb-6">
        Explore Nusantara adalah platform yang didedikasikan untuk mempromosikan
        keindahan alam dan budaya Indonesia. Kami percaya bahwa setiap sudut
        negeri ini menyimpan pesona yang layak untuk dieksplorasi.
      </p>
      <p className="text-gray-700 text-lg leading-relaxed">
        Dengan website ini, kami ingin memudahkan para wisatawan menemukan
        destinasi terbaik, mulai dari wisata alam, budaya, kuliner, hingga
        sejarah. Mari jelajahi Indonesia bersama kami!
      </p>
      <div className="mt-10 flex justify-center">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
          alt="Pantai"
          className="rounded-2xl shadow-xl w-full md:w-3/4"
        />
      </div>
    </div>
  );
}

export default Tentang;
