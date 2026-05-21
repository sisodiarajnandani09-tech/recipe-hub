import { FaMoon, FaSun } from "react-icons/fa";

const Navbar = ({
  darkMode,
  setDarkMode,
  search,
  setSearch,
}) => {
  return (
    <nav className="glass sticky top-0 z-50 p-4 flex justify-between items-center">

      <h1 className="text-3xl font-bold text-orange-500">
        Recipe Hub
      </h1>

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="px-4 py-2 rounded-full outline-none text-black"
      />

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? <FaSun size={22} /> : <FaMoon size={22} />}
      </button>

    </nav>
  );
};

export default Navbar;