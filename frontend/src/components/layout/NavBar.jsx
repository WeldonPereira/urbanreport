import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { Context } from "../../context/UserContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { authenticated, logout } = useContext(Context);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0d4b31]/95 backdrop-blur-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] font-['Montserrat']">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="shrink-0 flex items-center">
            <Link
              to="/"
              className="flex items-center gap-3 group transition-all duration-300"
            >
              <div className="bg-linear-to-br from-[#f2cf1d] to-[#d6b10f] text-[#0d4b31] px-3 py-1.5 rounded-2xl font-black text-lg shadow-lg group-hover:scale-105 transition-all duration-300">
                TIMBA
              </div>

              <div className="flex flex-col leading-none">
                <span className="text-white text-2xl font-black tracking-tight">
                  RESOLVE
                </span>

                <span className="text-[#d8e7dc] text-[11px] uppercase tracking-[0.25em] mt-1">
                  Timbaúba
                </span>
              </div>
            </Link>
          </div>

          <div className="hidden md:block">
            <ul className="flex items-center space-x-2 font-['Inter']">
              <li>
                <Link
                  to="/"
                  className="px-4 py-2 rounded-xl text-[#eef5eb] hover:bg-white/10 hover:text-[#f2cf1d] transition-all duration-300 font-medium"
                >
                  Explorar
                </Link>
              </li>

              {authenticated ? (
                <>
                  <li>
                    <Link
                      to="/issue/add"
                      className="px-5 py-2.5 rounded-2xl bg-linear-to-r from-[#f2cf1d] to-[#d6b10f] text-[#0d4b31] font-black shadow-lg hover:scale-105 hover:brightness-105 transition-all duration-300"
                    >
                      + Reportar
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/issue/myissues"
                      className="px-4 py-2 rounded-xl text-[#eef5eb] hover:bg-white/10 hover:text-[#f2cf1d] transition-all duration-300 font-medium"
                    >
                      Meus Relatos
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/user/profile"
                      className="px-4 py-2 rounded-xl text-[#eef5eb] hover:bg-white/10 hover:text-[#f2cf1d] transition-all duration-300 font-medium"
                    >
                      Perfil
                    </Link>
                  </li>

                  <li>
                    <button
                      onClick={logout}
                      className="px-4 py-2 rounded-xl bg-red-500/10 border border-red-400/20 text-red-100 hover:bg-red-500 hover:text-white transition-all duration-300 font-semibold"
                    >
                      Sair
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link
                      to="/login"
                      className="px-4 py-2 rounded-xl text-[#eef5eb] hover:bg-white/10 hover:text-[#f2cf1d] transition-all duration-300 font-medium"
                    >
                      Entrar
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/register"
                      className="px-5 py-2.5 rounded-2xl bg-linear-to-r from-[#f2cf1d] to-[#d6b10f] text-[#0d4b31] font-black shadow-lg hover:scale-105 hover:brightness-105 transition-all duration-300"
                    >
                      Cadastrar
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-11 h-11 flex items-center justify-center rounded-2xl bg-white/10 text-white hover:bg-white/20 hover:text-[#f2cf1d] transition-all duration-300"
            >
              <svg
                className="h-6 w-6"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        className={`${
          isOpen ? "max-h-125 opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden transition-all duration-500 md:hidden bg-[#0d4b31]/98 backdrop-blur-2xl border-t border-white/10`}
      >
        <div className="px-5 py-5 space-y-3 font-['Inter']">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="block px-4 py-3 rounded-2xl text-[#eef5eb] hover:bg-white/10 transition-all duration-300 font-medium"
          >
            Explorar
          </Link>

          {authenticated ? (
            <>
              <Link
                to="/issue/add"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-2xl bg-linear-to-r from-[#f2cf1d] to-[#d6b10f] text-[#0d4b31] font-black shadow-lg"
              >
                + Reportar Problema
              </Link>

              <Link
                to="/issue/myissues"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-2xl text-[#eef5eb] hover:bg-white/10 transition-all duration-300 font-medium"
              >
                Meus Relatos
              </Link>

              <Link
                to="/user/profile"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-2xl text-[#eef5eb] hover:bg-white/10 transition-all duration-300 font-medium"
              >
                Perfil
              </Link>

              <button
                onClick={() => {
                  logout();
                  setIsOpen(false);
                }}
                className="w-full px-4 py-3 rounded-2xl bg-red-500/10 border border-red-400/20 text-red-100 hover:bg-red-500 hover:text-white transition-all duration-300 font-bold"
              >
                Sair
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-2xl text-[#eef5eb] hover:bg-white/10 transition-all duration-300 font-medium"
              >
                Entrar
              </Link>

              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-2xl bg-linear-to-r from-[#f2cf1d] to-[#d6b10f] text-[#0d4b31] font-black shadow-lg"
              >
                Cadastrar
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
