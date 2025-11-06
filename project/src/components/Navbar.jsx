import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Explore Nusantara</h1>
        <div className="space-x-4">
          <Link to="/" className="hover:text-yellow-300">
            Home
          </Link>
          <Link to="/destinasi" className="hover:text-yellow-300">
            Destinasi
          </Link>
          <Link to="/tentang" className="hover:text-yellow-300">
            Tentang
          </Link>
          <Link to="/kontak" className="hover:text-yellow-300">
            Kontak
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
