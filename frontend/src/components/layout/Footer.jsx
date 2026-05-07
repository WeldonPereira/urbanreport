const Footer = () => {
  return (
    <footer className="w-full mt-auto bg-linear-to-b from-[#0f5c3a] to-[#0b3d28] border-t border-white/10 px-4 py-12">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        

        <div className="mb-4">
          <h2 className="text-2xl font-black text-white font-['Montserrat'] tracking-tight">
            Timba Resolve
          </h2>

          <div className="w-20 h-1 rounded-full bg-linear-to-r from-[#f2cf1d] to-[#d6b10f] mx-auto mt-3"></div>
        </div>

        <p className="font-['Inter'] text-[#dce7d7] text-sm sm:text-base leading-relaxed max-w-2xl">
          Transformando a participação cidadã em melhorias reais para uma
          Timbaúba mais organizada, moderna e conectada.
        </p>

        <div className="mt-8 pt-6 border-t border-white/10 w-full max-w-xl">
          <p className="text-xs sm:text-sm text-[#b8c9bc] font-['Inter'] tracking-wide">
            © 2026 Timba Resolve — Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
