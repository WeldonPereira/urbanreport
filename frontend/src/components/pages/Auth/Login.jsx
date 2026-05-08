import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import Input from "../../form/Input";
import { Context } from "../../../context/UserContext";

const Login = () => {
  const [user, setUser] = useState({});
  const { login } = useContext(Context);

  function handleChange(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    login(user);
  }

  return (
    <section className="min-h-[85vh] flex items-center justify-center bg-linear-to-b from-[#f7faf6] via-white to-[#edf5eb] px-4 py-10">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-2xl p-8 sm:p-10 rounded-4x1 border border-[#dbe7d7] shadow-[0_20px_60px_rgba(15,92,58,0.12)]">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-[#0f5c3a] font-['Montserrat'] mb-3 tracking-tight">
            Entrar
          </h1>

          <p className="text-gray-500 text-sm sm:text-base leading-relaxed font-['Inter']">
            Bem-vindo novamente. Faça login para acompanhar e colaborar com sua
            cidade.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-1">
          <Input
            text="E-mail"
            type="email"
            name="email"
            placeholder="Digite o seu e-mail"
            handleOnChange={handleChange}
          />

          <Input
            text="Senha"
            type="password"
            name="password"
            placeholder="Digite a sua senha"
            handleOnChange={handleChange}
          />

          <button
            type="submit"
            className="mt-5 bg-linear-to-r from-[#0f5c3a] to-[#18784e] text-white font-black py-3.5 rounded-2xl hover:scale-[1.02] hover:shadow-2xl hover:shadow-[#0f5c3a]/20 transition-all duration-300 active:scale-95 font-['Montserrat'] tracking-wide"
          >
            Entrar
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-gray-600 font-['Inter']">
            Ainda não possui conta?
          </p>

          <Link
            to="/register"
            className="inline-block mt-2 text-[#0f5c3a] font-black hover:text-[#d6b10f] transition-colors duration-300"
          >
            Criar conta gratuitamente
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Login;
