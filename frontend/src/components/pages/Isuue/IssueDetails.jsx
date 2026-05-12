import api from "../../../utils/api";
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import useFlashMessage from "../../../hooks/useFlashMessage";

const IssueDetails = () => {
  const [issue, setIssue] = useState({});
  const [comment, setComment] = useState("");
  const { id } = useParams();
  const { setFlashMessage } = useFlashMessage();
  const [token] = useState(localStorage.getItem("token") || "");

  useEffect(() => {
    api.get(`/issues/${id}`).then((response) => {
      setIssue(response.data.issue);
    });
  }, [id]);

  async function handleComment(e) {
    e.preventDefault();
    let msgType = "success";

    if (!comment.trim()) {
      setFlashMessage("O comentário não pode estar vazio.", "error");
      return;
    }

    const data = await api
      .post(
        `/issues/${id}/comment`,
        { text: comment },
        {
          headers: {
            Authorization: `Bearer ${JSON.parse(token)}`,
          },
        },
      )
      .then((response) => {
        setIssue(response.data.issue);
        setComment("");
        return response.data;
      })
      .catch((err) => {
        msgType = "error";
        return err.response.data;
      });

    setFlashMessage(data.message, msgType);
  }

  return (
    <>
      {issue.title && (
        <section className="max-w-5xl mx-auto p-4 sm:p-8 mb-10 font-['Inter']">
          <div className="flex flex-col lg:flex-row gap-10 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex-1 space-y-4">
              <div className="grid grid-cols-1 gap-4">
                {issue.images.map((image, index) => (
                  <img
                    key={index}
                    src={`${import.meta.env.VITE_API}/images/issues/${image}`}
                    alt={issue.title}
                    className="w-full h-96 object-cover rounded-2xl shadow-sm border border-gray-100"
                  />
                ))}
              </div>
            </div>

            <div className="flex-1 flex flex-col py-4">
              <div className="mb-6">
                <h1 className="text-4xl font-extrabold text-brand-blue font-['Montserrat'] mb-2">
                  {issue.title}
                </h1>
                <span className="bg-brand-yellow text-brand-blue px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                  {issue.category}
                </span>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3 text-gray-600">
                  <span className="text-xl">📍</span>
                  <div>
                    <p className="font-bold text-gray-800">Localização:</p>
                    <p>{issue.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-gray-600">
                  <span className="text-xl">📝</span>
                  <div>
                    <p className="font-bold text-gray-800">Descrição:</p>
                    <p>{issue.description}</p>
                  </div>
                </div>
              </div>

              <div className="mt-auto border-t border-gray-100 pt-8">
                <h2 className="text-2xl font-bold text-gray-800 font-['Montserrat'] mb-6 flex items-center gap-2">
                  Discussão Pública
                  <span className="bg-brand-blue text-white text-xs px-2 py-1 rounded-full">
                    {issue.comments?.length || 0}
                  </span>
                </h2>

                {token ? (
                  <form onSubmit={handleComment} className="mb-8">
                    <textarea
                      className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-brand-blue outline-none transition-all resize-none text-sm"
                      placeholder="Adicione informações ou atualizações..."
                      rows="3"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                    ></textarea>
                    <button
                      type="submit"
                      className="mt-2 bg-brand-blue text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-800 transition-all shadow-md active:scale-95 text-sm"
                    >
                      Enviar Comentário
                    </button>
                  </form>
                ) : (
                  <div className="mb-8 p-4 bg-blue-50 rounded-xl border border-blue-100 text-sm">
                    <p className="text-blue-700">
                      Deseja participar da discussão?{" "}
                      <Link to="/login" className="font-bold underline">
                        Faça login
                      </Link>{" "}
                      para comentar.
                    </p>
                  </div>
                )}

                <div className="space-y-4 max-h-100 overflow-y-auto pr-2 custom-scrollbar">
                  {issue.comments?.length > 0 ? (
                    issue.comments.map((c, index) => (
                      <div
                        key={index}
                        className="bg-gray-50 p-4 rounded-2xl border border-gray-100"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 rounded-full bg-brand-yellow flex items-center justify-center font-bold text-xs text-brand-blue">
                            {c.userName ? c.userName[0].toUpperCase() : "U"}
                          </div>
                          <span className="font-bold text-gray-700 text-sm">
                            {c.userName}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {c.text}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-400 italic text-sm text-center py-4">
                      Ainda não há comentários. Seja o primeiro a colaborar!
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default IssueDetails;
