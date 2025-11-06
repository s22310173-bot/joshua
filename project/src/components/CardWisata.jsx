function CardWisata({ image, title, location, description }) {
  return (
    <div className="bg-white shadow-md rounded-2xl overflow-hidden transform hover:scale-105 transition-transform duration-300">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4 text-left">
        <h3 className="text-xl font-semibold text-blue-700">{title}</h3>
        <p className="text-sm text-gray-500 italic">{location}</p>
        <p className="mt-2 text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );
}

export default CardWisata;
