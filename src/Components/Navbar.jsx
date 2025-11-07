const Navbar = () => {
  return (
    <nav className="bg-[#EFAF07] select-none">
      <div className="flex items-center justify-between px-6 md:px-[80px] py-6 md:py-[40px]">
        {/* Logo */}
        <p className="font-dappr text-3xl md:text-4xl font-black cursor-pointer transition-transform duration-500 hover:scale-125">
          dappr
        </p>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-20">
          <div className="flex items-center gap-8 font-medium">
            <p className="cursor-pointer border-b-2 border-transparent hover:border-black transition-all duration-300">
              About us
            </p>
            <p className="cursor-pointer border-b-2 border-transparent hover:border-black transition-all duration-300">
              Profile
            </p>
            <p className="cursor-pointer border-b-2 border-transparent hover:border-black transition-all duration-300">
              Team
            </p>
            <p className="cursor-pointer border-b-2 border-transparent hover:border-black transition-all duration-300">
              Contact
            </p>
          </div>

          <button className="font-medium border-2 border-black rounded-3xl px-8 py-2 cursor-pointer hover:bg-black hover:text-white transition-all duration-300">
            Sign in
          </button>
        </div>

        {/* Mobile Menu Toggle (hidden on desktop) */}
        <div className="md:hidden">
          <input type="checkbox" id="menu-toggle" className="peer hidden" />
          <label
            htmlFor="menu-toggle"
            className="cursor-pointer text-black text-3xl select-none"
          >
            ☰
          </label>

          {/* Mobile Menu */}
          <div className="hidden peer-checked:flex flex-col absolute left-0 top-[72px] w-full bg-[#EFAF07] items-center gap-6 pb-6 font-medium shadow-md">
            <p className="cursor-pointer border-b-2 border-transparent hover:border-black transition-all duration-300">
              About us
            </p>
            <p className="cursor-pointer border-b-2 border-transparent hover:border-black transition-all duration-300">
              Profile
            </p>
            <p className="cursor-pointer border-b-2 border-transparent hover:border-black transition-all duration-300">
              Team
            </p>
            <p className="cursor-pointer border-b-2 border-transparent hover:border-black transition-all duration-300">
              Contact
            </p>
            <button className="font-medium border-2 border-black rounded-3xl px-6 py-2 cursor-pointer hover:bg-black hover:text-white transition-all duration-300">
              Sign in
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
