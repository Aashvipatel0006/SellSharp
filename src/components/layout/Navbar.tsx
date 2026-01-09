const Navbar = () => {
  return (
    <nav className="border-b">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <h1 className="text-xl font-bold text-blue-600">SellSharp</h1>
        <button className="rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">
          Get Started
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
