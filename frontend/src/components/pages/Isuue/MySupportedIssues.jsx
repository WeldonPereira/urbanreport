import api from "../../../utils/api";
import { useState, useEffect } from "react";

const MySupportedIssues = () => {
  const [issues, setIssues] = useState([]);
  const [token] = useState(localStorage.getItem("token") || "");

  useEffect(() => {
    api
      .get("/issues/mysupported", {
        headers: {
          Authorization: `Bearer ${JSON.parse(token)}`,
        },
      })
      .then((response) => {
        setIssues(response.data.issues);
      });
  }, [token]);

  return (
    <section className="min-h-screen bg-linear-to-b from-[#f7faf6] via-white to-[#edf5eb] py-12 px-4 font-['Inter']">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white/90 backdrop-blur-2xl rounded-4x1 border border-[#dbe7d7] shadow-[0_20px_60px_rgba(15,92,58,0.10)] p-6 sm:p-8 mb-10">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#0f5c3a]/10 text-[#0f5c3a] px-4 py-2 rounded-full text-sm font-bold mb-4">
                🌿 Participação cidadã
              </div>

              <h1 className="text-4xl font-black text-[#0f5c3a] font-['Montserrat'] tracking-tight">
                Apoios e Monitoramento
              </h1>

              <p className="text-gray-500 mt-3 leading-relaxed max-w-2xl">
                Acompanhe as ocorrências que você apoiou e monitore o andamento
                das melhorias urbanas da cidade.
              </p>
            </div>

            <div className="bg-linear-to-r from-[#0f5c3a] to-[#18784e] text-white px-6 py-5 rounded-3xl shadow-xl text-center min-w-45">
              <p className="text-sm uppercase tracking-widest text-[#d9ebe0] font-bold">
                Total apoiado
              </p>

              <h2 className="text-4xl font-black mt-2 font-['Montserrat']">
                {issues.length}
              </h2>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {issues.length > 0 ? (
            issues.map((issue) => (
              <div
                key={issue._id}
                className="group bg-white/90 backdrop-blur-xl border border-[#dbe7d7] rounded-[30px] p-5 sm:p-6 shadow-[0_10px_40px_rgba(15,92,58,0.08)] hover:shadow-[0_20px_50px_rgba(15,92,58,0.14)] transition-all duration-500"
              >
                <div className="flex flex-col xl:flex-row justify-between gap-6">
                  <div className="flex flex-col sm:flex-row gap-5 w-full">
                    <div className="relative">
                      <img
                        src={`${import.meta.env.VITE_API}/images/issues/${issue.images[0]}`}
                        alt={issue.title}
                        className="w-full sm:w-32 h-32 rounded-3xl object-cover border border-[#dbe7d7] shadow-md"
                      />

                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-[#0f5c3a] shadow-sm">
                        Apoiado
                      </div>
                    </div>

                    <div className="flex flex-col justify-center">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <h3 className="text-2xl font-black text-[#163f2e] font-['Montserrat'] leading-tight">
                          {issue.title}
                        </h3>

                        {issue.resolved ? (
                          <span className="bg-[#e8f6ed] text-[#157347] text-xs font-black px-3 py-1.5 rounded-full uppercase tracking-wider border border-[#cce9d6]">
                            Resolvido
                          </span>
                        ) : (
                          <span className="bg-[#fff8dd] text-[#c59d00] text-xs font-black px-3 py-1.5 rounded-full uppercase tracking-wider border border-[#f3df8a]">
                            Em análise
                          </span>
                        )}
                      </div>

                      <div className="flex flex-col gap-2">
                        <p className="text-gray-500 leading-relaxed">
                          📍{" "}
                          <span className="font-semibold text-[#184533]">
                            Local:
                          </span>{" "}
                          {issue.address}
                        </p>

                        <p className="text-gray-500 leading-relaxed">
                          👤{" "}
                          <span className="font-semibold text-[#184533]">
                            Relatado por:
                          </span>{" "}
                          {issue.user.name}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center">
                    {issue.resolved ? (
                      <div className="bg-[#e8f6ed] border border-[#cce9d6] px-6 py-4 rounded-3xl text-center min-w-45">
                        <p className="text-[#157347] font-black uppercase tracking-widest text-xs">
                          Situação
                        </p>

                        <h3 className="text-[#157347] font-black text-lg mt-1">
                          Resolvido
                        </h3>
                      </div>
                    ) : (
                      <div className="bg-[#fff8dd] border border-[#f3df8a] px-6 py-4 rounded-3xl text-center min-w-45">
                        <p className="text-[#c59d00] font-black uppercase tracking-widest text-xs">
                          Situação
                        </p>

                        <h3 className="text-[#c59d00] font-black text-lg mt-1">
                          Em andamento
                        </h3>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-[36px] border border-[#dbe7d7] shadow-[0_10px_40px_rgba(15,92,58,0.06)] py-28 px-6 text-center">
              <div className="text-7xl mb-6">🏙️</div>

              <h2 className="text-3xl font-black text-[#0f5c3a] font-['Montserrat'] mb-4">
                Nenhum apoio encontrado
              </h2>

              <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
                Você ainda não apoiou nenhuma ocorrência da comunidade.
                Participe ajudando a destacar problemas importantes da cidade.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default MySupportedIssues;
