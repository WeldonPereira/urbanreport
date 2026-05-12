import api from "../../../utils/api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../form/Input";
import useFlashMessage from "../../../hooks/useFlashMessage";

const AddIssue = () => {
  const [issue, setIssue] = useState({ images: [] });
  const [preview, setPreview] = useState([]);
  const [token] = useState(localStorage.getItem("token") || "");
  const { setFlashMessage } = useFlashMessage();
  const navigate = useNavigate();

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
      .post("/issues/create", formData, {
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
              Novo Relato
            </h1>

            <p className="text-[#d9ebe0] mt-4 max-w-2xl mx-auto leading-relaxed">
              Informe problemas urbanos e contribua para uma cidade mais segura,
              limpa e organizada.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 sm:p-10">
          <div className="mb-8">
            <div className="flex flex-wrap gap-4 justify-center">
              {preview.length > 0 ? (
                preview.map((image, index) => (
                  <img
                    key={index}
                    src={URL.createObjectURL(image)}
                    alt="preview"
                    className="w-28 h-28 object-cover rounded-3xl border-2 border-[#f2cf1d] shadow-lg"
                  />
                ))
              ) : (
                <div className="w-full h-52 bg-[#f8fbf7] rounded-[28px] border-2 border-dashed border-[#cfe0d4] flex flex-col items-center justify-center text-gray-400">
                  <span className="text-5xl mb-4">📷</span>

                  <p className="font-semibold">Nenhuma imagem selecionada</p>
                </div>
              )}
            </div>
          </div>

          <Input
            text="Fotos da Ocorrência"
            type="file"
            name="images"
            handleOnChange={onFileChange}
            multiple={true}
          />

          <Input
            text="Título do Problema"
            type="text"
            name="title"
            placeholder="Ex: Buraco na via, poste apagado..."
            handleOnChange={handleChange}
          />

          <Input
            text="Endereço / Referência"
            type="text"
            name="address"
            placeholder="Rua, bairro ou ponto de referência"
            handleOnChange={handleChange}
          />

          <div className="mb-6">
            <label className="block mb-2 ml-1 text-sm font-bold text-[#184533] font-['Montserrat'] tracking-wide">
              Categoria
            </label>

            <select
              name="category"
              onChange={handleChange}
              className="w-full px-5 py-3.5 rounded-2xl border border-[#dce7d7] bg-[#f8fbf7] text-[#184533] outline-none transition-all duration-300 shadow-sm focus:border-[#0f5c3a] focus:bg-white focus:ring-4 focus:ring-[#0f5c3a]/10"
            >
              <option value="">Selecione uma categoria</option>
              <option value="iluminacao">Iluminação Pública</option>
              <option value="pavimentacao">Pavimentação/Buracos</option>
              <option value="lixo">Lixo/Entulho</option>
              <option value="agua_esgoto">Água e Esgoto</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="block mb-2 ml-1 text-sm font-bold text-[#184533] font-['Montserrat'] tracking-wide">
              Descrição Detalhada
            </label>

            <textarea
              name="description"
              rows="5"
              placeholder="Descreva detalhadamente a situação encontrada"
              onChange={handleChange}
              className="w-full px-5 py-4 rounded-2xl border border-[#dce7d7] bg-[#f8fbf7] text-[#184533] placeholder:text-gray-400 outline-none transition-all duration-300 shadow-sm focus:border-[#0f5c3a] focus:bg-white focus:ring-4 focus:ring-[#0f5c3a]/10 resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full mt-8 bg-linear-to-r from-[#0f5c3a] to-[#18784e] text-white font-black py-4 rounded-2xl hover:scale-[1.01] hover:shadow-2xl hover:shadow-[#0f5c3a]/20 transition-all duration-300 active:scale-95 font-['Montserrat'] tracking-wide"
          >
            Enviar Relato
          </button>
        </form>
      </div>
    </section>
  );
};

export default AddIssue;
