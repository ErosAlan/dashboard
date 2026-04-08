import { NavLink } from "react-router-dom";
import productLogoUrl from "../assets/react.svg";

const navLinkClass = ({ isActive }: { isActive: boolean }) => {
  return [
    "block py-2 text-sm font-medium transition-colors",
    isActive
      ? "text-blue-700"
      : "text-gray-700 hover:text-blue-700",
  ].join(" ");
};

const Navbar: React.FC = () => {
  return (
    <nav className="bg-white border-b shadow-sm">
      <div className="flex items-center justify-between w-full max-w-screen-xl mx-auto px-6 py-3 gap-5">

        {/* 🔹 IZQUIERDA: Logo + nombre */}
        <NavLink to="/" className="flex items-center gap-2">
          <img
            src={productLogoUrl}
            alt="Logo"
            className="h-6 w-6"
          />
          <span className="text-xl font-semibold text-gray-900">
            Mi directorio
          </span>
        </NavLink>

        {/* 🔹 CENTRO: Menú */}
        <ul className="flex items-center gap-10 font-medium">
          <li>
            <NavLink to="/" end className={navLinkClass}>
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink to="/empresas" className={navLinkClass}>
              Empresas
            </NavLink>
          </li>
        </ul>

        {/* 🔹 DERECHA: Botón */}
        <NavLink
          to="/login"
          className="text-white bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg text-sm transition"
        >
          Log in
        </NavLink>

      </div>
    </nav>
  );
};

export default Navbar;