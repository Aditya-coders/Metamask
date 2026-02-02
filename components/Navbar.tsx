"use client";

export default function Navbar() {
  return (
    <header className="w-full py-6">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6">

        {/* Logo */}
        <div className="flex items-center gap-1 font-black text-2xl">
          <span>Meta</span>
          <span>Mask</span>
        </div>

        {/* Menu */}
        <nav className="hidden md:flex gap-8 text-lg font-medium">
          <a href="#" className="hover:underline">Features</a>
          <a href="#" className="hover:underline">Developer</a>
          <a href="#" className="hover:underline">Card</a>
          <a href="#" className="hover:underline">MetaMask USD</a>
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <button className="bg-black text-white px-6 py-3 rounded-full font-bold hover:scale-105 transition">
            GET METAMASK
          </button>

          {/* Mobile icon */}
          <button className="md:hidden w-10 h-10 flex items-center justify-center rounded-full border">
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
