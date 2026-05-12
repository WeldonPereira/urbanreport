import api from "../../utils/api";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const Home = () => {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    api.get("/issues").then((response) => {
      setIssues(response.data.issues);
    });
  }, []);

  return (
    <section className="min-h-screen bg-linear-to-b from-[#f8faf7] via-white to-[#eef5eb] py-12 font-['Inter']">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-4xl sm:text-6xl font-black text-[#0f5c3a] font-['Montserrat'] mb-6 tracking-tight leading-tight">
            Sua cidade mais{" "}
            <span className="text-[#d6b10f] drop-shadow-sm">organizada</span>,
            moderna e conectada.
          </h1>

          <p className="text-gray-600 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
            Acompanhe ocorrências, participe das melhorias da cidade e fortaleça
            a comunicação entre população e gestão pública de forma simples,
            rápida e transparente.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {issues.length > 0 ? (
            issues.map((issue) => (
              <div
                key={issue._id}
                className="group bg-white/90 backdrop-blur-xl rounded-4x1 overflow-hidden border border-[#dce7d7] shadow-[0_10px_40px_rgba(15,92,58,0.08)] hover:shadow-[0_20px_50px_rgba(15,92,58,0.18)] hover:-translate-y-2 transition-all duration-500"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={`${import.meta.env.VITE_API}/images/issues/${issue.images[0]}`}
                    alt={issue.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent" />

                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#0f5c3a] shadow-md border border-white/60">
                      {issue.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-5">
                    <h3 className="text-xl font-black text-[#143d2d] font-['Montserrat'] leading-snug line-clamp-2 mb-3">
                      {issue.title}
                    </h3>

                    <p className="text-gray-500 text-sm flex items-start gap-2 leading-relaxed">
                      <span className="text-[#d6b10f] text-base">📍</span>
                      <span className="line-clamp-2">{issue.address}</span>
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    {issue.resolved ? (
                      <div className="flex-1 bg-[#e8f6ed] text-[#157347] text-center font-bold py-3 rounded-2xl text-sm border border-[#cce9d6] shadow-sm">
                        ✅ Resolvido
                      </div>
                    ) : (
                      <Link
                        to={`/issue/${issue._id}`}
                        className="flex-1 block text-center bg-linear-to-r from-[#0f5c3a] to-[#18784e] text-white font-bold py-3 px-1 rounded-2xl hover:scale-[1.02] hover:shadow-xl hover:shadow-[#0f5c3a]/20 transition-all duration-300 active:scale-95 text-sm font-['Montserrat']"
                      >
                        Ver Detalhes
                      </Link>
                    )}

                    {!issue.resolved && (
                      <div className="min-w-20.5 flex flex-col items-center justify-center bg-[#f7f8f5] px-3 py-2 rounded-2xl border border-[#e4eadf]">
                        <span className="text-sm font-black text-[#0f5c3a]">
                          {issue.comments?.length || 0}
                        </span>

                        <span className="text-[10px] text-gray-400 uppercase tracking-wider font-extrabold">
                          Comentários
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full">
              <div className="text-center py-32 bg-white rounded-[40px] border border-[#dce7d7] shadow-[0_10px_40px_rgba(15,92,58,0.06)]">
                <span className="text-6xl mb-6 block">🌿</span>

                <h2 className="text-2xl font-black text-[#0f5c3a] mb-3 font-['Montserrat']">
                  Nenhuma ocorrência registrada
                </h2>

                <p className="text-gray-500 text-lg leading-relaxed max-w-xl mx-auto">
                  Sua cidade está tranquila no momento. Continue acompanhando e
                  ajudando a construir uma comunidade mais organizada e segura.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Home;
