import CardWisata from "../components/CardWisata";
import pantaiKuta from "../assets/PantaiKuta.jpg";
import bromo from "../assets/Bromo.jpg";
import rajaampat from "../assets/RajaAmpat.jpg";
import danauToba from "../assets/DanauToba.jpg";
function Destinasi() {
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

  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-bold text-blue-700 mb-6">
        Destinasi Wisata Populer
      </h2>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-items-center">
        {dataWisata.map((item, index) => (
          <CardWisata
            key={index}
            image={item.image}
            title={item.title}
            location={item.location}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
}

export default Destinasi;
