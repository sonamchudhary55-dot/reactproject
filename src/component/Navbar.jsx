import logo from "../assets/logo.png";

function Navbar() {
  return (
    <header className="border-b border-white/10">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="text-lg font-semibold tracking-wide">
          <img src={logo} alt="Logo" className="h-8 w-auto" />
        </div>

        <nav className="hidden gap-8 text-sm text-white md:flex">
          <a href="#" className="hover:text-white">Feature</a>
          <a href="#" className="hover:text-white">Pricing & Plans</a>
        </nav>

        <div className="flex items-center gap-3">
          <button className="hidden text-sm text-white/70 sm:block">
            English
          </button>
          <button className="rounded-full border border-white/20 px-4 py-2 text-sm hover:bg-white hover:text-black transition">
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;