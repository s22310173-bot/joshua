function Footer() {
  return (
    <footer className="bg-blue-700 text-white text-center py-6 mt-10">
      <p className="text-sm">
        © {new Date().getFullYear()} Explore Nusantara. All rights reserved.
      </p>
      <p className="text-xs mt-2">Dibuat dengan 💙 oleh Tim Wisata React.</p>
    </footer>
  );
}

export default Footer;
