import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../../utils/api";
import useFlashMessage from "../../../hooks/useFlashMessage";

const MyIssues = () => {
  const [issues, setIssues] = useState([]);
  const [token] = useState(localStorage.getItem("token") || "");
  const { setFlashMessage } = useFlashMessage();

  useEffect(() => {
    api
      .get("/issues/myissues", {
        headers: {
          Authorization: `Bearer ${JSON.parse(token)}`,
        },
      })
      .then((response) => {
        setIssues(response.data.issues);
      });
  }, [token]);

  async function removeIssue(id) {
    let msgType = "success";

    const data = await api
      .delete(`/issues/${id}`, {
        headers: {
          Authorization: `Bearer ${JSON.parse(token)}`,
        },
      })
      .then((response) => {
        const updatedIssues = issues.filter((issue) => issue._id !== id);
        setIssues(updatedIssues);
        return response.data;
      })
      .catch((err) => {
        msgType = "error";
        return err.response.data;
      });

    setFlashMessage(data.message, msgType);
  }

  return (
    <section className="min-h-screen bg-gradient-to-b from-[#f7faf6] via-white to-[#edf5eb] py-12 px-4 font-['Inter']">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white/90 backdrop-blur-2xl rounded-[32px] border border-[#dbe7d7] shadow-[0_20px_60px_rgba(15,92,58,0.10)] p-6 sm:p-8 mb-10">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#0f5c3a]/10 text-[#0f5c3a] px-4 py-2 rounded-full text-sm font-bold mb-4">
                📍 Painel de ocorrências
              </div>

              <h1 className="text-4xl font-black text-[#0f5c3a] font-['Montserrat'] tracking-tight">
                Meus Relatos
              </h1>

              <p className="text-gray-500 mt-3 leading-relaxed">
                Gerencie e acompanhe todas as ocorrências enviadas para a
                plataforma.
              </p>
            </div>

            <Link
              to="/issue/add"
              className="w-full sm:w-auto bg-gradient-to-r from-[#0f5c3a] to-[#18784e] text-white px-7 py-4 rounded-2xl font-black hover:scale-[1.02] hover:shadow-2xl hover:shadow-[#0f5c3a]/20 transition-all duration-300 text-center font-['Montserrat']"
            >
              + Novo Relato
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {issues.length > 0 ? (
            issues.map((issue) => (
              <div
                key={issue._id}
                className="group bg-white/90 backdrop-blur-xl border border-[#dbe7d7] rounded-[28px] p-5 sm:p-6 shadow-[0_10px_40px_rgba(15,92,58,0.08)] hover:shadow-[0_20px_50px_rgba(15,92,58,0.14)] transition-all duration-500"
              >
                <div className="flex flex-col xl:flex-row justify-between gap-6">
                  <div className="flex flex-col sm:flex-row gap-5 w-full">
                    <img
                      src={`${import.meta.env.VITE_API}/images/issues/${issue.images[0]}`}
                      alt={issue.title}
                      className="w-full sm:w-32 h-32 rounded-3xl object-cover border border-[#dbe7d7] shadow-md"
                    />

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

                      <p className="text-gray-500 leading-relaxed max-w-2xl">
                        📍 {issue.address}
                      </p>
                    </div>
                  </div>

                  {!issue.resolved && (
                    <div className="flex flex-col sm:flex-row gap-3 w-full xl:w-auto">
                      <Link
                        to={`/issue/edit/${issue._id}`}
                        className="flex items-center justify-center gap-2 min-w-35 px-5 py-3 rounded-2xl border border-[#cfe0d4] bg-linear-to-b from-white to-[#f4faf3] text-[#0f5c3a] font-black hover:border-[#0f5c3a]/30 hover:bg-[#edf5eb] hover:shadow-lg hover:shadow-[#0f5c3a]/10 transition-all duration-300 active:scale-95"
                      >
                        <span>✏️</span>
                        Editar
                      </Link>

                      <button
                        onClick={() => removeIssue(issue._id)}
                        className="flex items-center justify-center gap-2 min-w-35 px-5 py-3 rounded-2xl border border-red-200 bg-linear-to-b from-red-50 to-red-100 text-red-600 font-black hover:bg-red-500 hover:text-white hover:border-red-500 hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300 active:scale-95"
                      >
                        <span>🗑️</span>
                        Excluir
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-[36px] border border-[#dbe7d7] shadow-[0_10px_40px_rgba(15,92,58,0.06)] py-28 px-6 text-center">
              <div className="text-7xl mb-6">🌿</div>

              <h2 className="text-3xl font-black text-[#0f5c3a] font-['Montserrat'] mb-4">
                Nenhum relato encontrado
              </h2>

              <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
                Você ainda não enviou nenhuma ocorrência para a plataforma.
                Ajude a melhorar a cidade criando seu primeiro relato.
              </p>

              <Link
                to="/issue/add"
                className="inline-block mt-8 bg-gradient-to-r from-[#0f5c3a] to-[#18784e] text-white px-7 py-4 rounded-2xl font-black hover:scale-[1.02] transition-all duration-300"
              >
                Criar primeiro relato
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default MyIssues;
