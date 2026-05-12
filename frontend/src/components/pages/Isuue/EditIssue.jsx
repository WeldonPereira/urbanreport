import api from "../../../utils/api";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Input from "../../form/Input";
import useFlashMessage from "../../../hooks/useFlashMessage";

const EditIssue = () => {
  const [issue, setIssue] = useState({ images: [] });
  const [preview, setPreview] = useState([]);
  const [token] = useState(localStorage.getItem("token") || "");
  const { id } = useParams();
  const { setFlashMessage } = useFlashMessage();
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get(`/issues/${id}`, {
        headers: {
          Authorization: `Bearer ${JSON.parse(token)}`,
        },
      })
      .then((response) => {
        setIssue(response.data.issue);
      });
  }, [token, id]);

  function onFileChange(e) {
    const files = Array.from(e.target.files);
    setPreview(files);
    setIssue({ ...issue, images: files });
  }

  function handleChange(e) {
    setIssue({ ...issue, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    let msgType = "success";

    const formData = new FormData();

    Object.keys(issue).forEach((key) => {
      if (key === "images") {
        for (let i = 0; i < issue[key].length; i++) {
          formData.append("images", issue[key][i]);
        }
      } else {
        formData.append(key, issue[key]);
      }
    });

    const data = await api
      .patch(`/issues/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${JSON.parse(token)}`,
          "Content-Type": "multipart/form-data",
        },
      })
      .then((response) => response.data)
      .catch((err) => {
        msgType = "error";
        return err.response.data;
      });

    setFlashMessage(data.message, msgType);

    if (msgType !== "error") navigate("/issue/myissues");
  }

  return (
    <section className="min-h-screen bg-linear-to-b from-[#f7faf6] via-white to-[#edf5eb] py-12 px-4 font-['Inter']">
      <div className="max-w-3xl mx-auto bg-white/90 backdrop-blur-2xl rounded-[36px] border border-[#dbe7d7] shadow-[0_20px_60px_rgba(15,92,58,0.12)] overflow-hidden">
        <div className="bg-linear-to-r from-[#0f5c3a] to-[#18784e] px-8 py-10 text-center relative">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_white,_transparent_40%)]"></div>

          <div className="relative">
            <h1 className="text-4xl font-black text-white font-['Montserrat'] tracking-tight">
              Editar Relato
            </h1>

            <p className="text-[#d9ebe0] mt-4 max-w-2xl mx-auto leading-relaxed">
              Atualize as informações da ocorrência e mantenha os dados sempre
              corretos e detalhados.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 sm:p-10">
          <div className="mb-8">
            <div className="flex flex-wrap gap-4 justify-center">
              {preview.length > 0
                ? preview.map((image, index) => (
                    <img
                      key={index}
                      src={URL.createObjectURL(image)}
                      alt="Preview"
                      className="w-28 h-28 object-cover rounded-3xl border-2 border-[#f2cf1d] shadow-lg"
                    />
                  ))
                : issue.images &&
                  issue.images.map((image, index) => (
                    <img
                      key={index}
                      src={`${import.meta.env.VITE_API}/images/issues/${image}`}
                      alt={issue.title}
                      className="w-28 h-28 object-cover rounded-3xl border border-[#dbe7d7] shadow-md"
                    />
                  ))}
            </div>
          </div>

          <Input
            text="Atualizar Fotos"
            type="file"
            name="images"
            handleOnChange={onFileChange}
            multiple={true}
          />

          <Input
            text="Título da Ocorrência"
            type="text"
            name="title"
            placeholder="Ex: Buraco na via, poste apagado..."
            handleOnChange={handleChange}
            value={issue.title || ""}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5">
            <Input
              text="Categoria"
              type="text"
              name="category"
              placeholder="Ex: Iluminação, pavimentação..."
              handleOnChange={handleChange}
              value={issue.category || ""}
            />

            <Input
              text="Endereço aproximado"
              type="text"
              name="address"
              placeholder="Rua, número e bairro"
              handleOnChange={handleChange}
              value={issue.address || ""}
            />
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="submit"
              className="bg-linear-to-r from-[#0f5c3a] to-[#18784e] text-white font-black py-4 rounded-2xl hover:scale-[1.01] hover:shadow-2xl hover:shadow-[#0f5c3a]/20 transition-all duration-300 active:scale-95 font-['Montserrat'] tracking-wide"
            >
              Salvar Alterações
            </button>

            <button
              type="button"
              onClick={() => navigate("/issue/myissues")}
              className="bg-[#f4f7f3] border border-[#dbe7d7] text-[#184533] font-black py-4 rounded-2xl hover:bg-[#eaf2e7] transition-all duration-300 font-['Montserrat']"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default EditIssue;
