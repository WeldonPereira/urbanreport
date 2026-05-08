import { useState, useEffect } from "react";
import api from "../../../utils/api";
import useFlashMessage from "../../../hooks/useFlashMessage";
import Input from "../../form/Input";

const Profile = () => {
  const [user, setUser] = useState({});
  const [preview, setPreview] = useState("");
  const { setFlashMessage } = useFlashMessage();
  const token = localStorage.getItem("token") || "";

  useEffect(() => {
    api
      .get("/users/checkuser", {
        headers: {
          Authorization: `Bearer ${JSON.parse(token)}`,
        },
      })
      .then((response) => {
        setUser(response.data);
      });
  }, [token]);

  function onFileChange(e) {
    setPreview(e.target.files[0]);
    setUser({ ...user, [e.target.name]: e.target.files[0] });
  }

  function handleChange(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    let msgType = "success";

    const formData = new FormData();

    Object.keys(user).forEach((key) => {
      if (user[key] !== null && user[key] !== undefined) {
        formData.append(key, user[key]);
      }
    });

    const data = await api
      .patch(`/users/edit/${user._id}`, formData, {
        headers: {
          Authorization: `Bearer ${JSON.parse(token)}`,
          "Content-Type": "multipart/form-data",
        },
      })
      .then((response) => {
        return response.data;
      })
      .catch((err) => {
        msgType = "error";
        return err.response.data;
      });

    setFlashMessage(data.message, msgType);
  }

  return (
    <section className="min-h-screen bg-linear-to-b from-[#f7faf6] via-white to-[#edf5eb] py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white/90 backdrop-blur-2xl rounded-[36px] border border-[#dbe7d7] shadow-[0_20px_60px_rgba(15,92,58,0.12)] overflow-hidden">
        <div className="bg-linear-to-r from-[#0f5c3a] to-[#18784e] px-8 py-10 text-center relative">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_white,_transparent_40%)]"></div>

          <div className="relative flex flex-col items-center">
            <div className="relative group mb-6">
              {user.image || preview ? (
                <img
                  className="w-36 h-36 rounded-full object-cover border-4 border-[#f2cf1d] shadow-2xl"
                  src={
                    preview
                      ? URL.createObjectURL(preview)
                      : `${import.meta.env.VITE_API}/images/users/${user.image}`
                  }
                  alt={user.name}
                />
              ) : (
                <div className="w-36 h-36 rounded-full bg-white/10 backdrop-blur-md border-4 border-[#f2cf1d] flex items-center justify-center text-white shadow-2xl">
                  <span className="text-5xl">👤</span>
                </div>
              )}

              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#f2cf1d] text-[#0f5c3a] px-4 py-1 rounded-full text-xs font-black shadow-lg tracking-wide">
                PERFIL
              </div>
            </div>

            <h1 className="text-4xl font-black text-white font-['Montserrat'] tracking-tight">
              Meu Perfil
            </h1>

            <p className="text-[#d9ebe0] text-sm sm:text-base mt-3 max-w-xl leading-relaxed">
              Gerencie suas informações pessoais e mantenha seu cadastro sempre
              atualizado.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 sm:p-10">
          <div className="mb-8">
            <Input
              text="Foto de Perfil"
              type="file"
              name="image"
              handleOnChange={onFileChange}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5">
            <Input
              text="Nome Completo"
              type="text"
              name="name"
              placeholder="Seu nome"
              handleOnChange={handleChange}
              value={user.name || ""}
            />

            <Input
              text="E-mail"
              type="email"
              name="email"
              placeholder="Seu e-mail"
              handleOnChange={handleChange}
              value={user.email || ""}
            />

            <Input
              text="Telefone de Contato"
              type="text"
              name="phone"
              placeholder="(00) 00000-0000"
              handleOnChange={handleChange}
              value={user.phone || ""}
            />
          </div>

          <div className="my-10 flex items-center gap-4">
            <div className="flex-1 h-px bg-[#dbe7d7]"></div>

            <span className="text-xs font-black text-[#0f5c3a] uppercase tracking-[0.25em]">
              Segurança
            </span>

            <div className="flex-1 h-px bg-[#dbe7d7]"></div>
          </div>

          <p className="text-sm text-gray-500 mb-6 leading-relaxed">
            Caso deseje alterar sua senha, preencha os campos abaixo.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5">
            <Input
              text="Nova Senha"
              type="password"
              name="password"
              placeholder="Mínimo 6 caracteres"
              handleOnChange={handleChange}
            />

            <Input
              text="Confirmar Nova Senha"
              type="password"
              name="confirmpassword"
              placeholder="Repita a nova senha"
              handleOnChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="w-full mt-10 bg-linear-to-r from-[#0f5c3a] to-[#18784e] text-white font-black py-4 rounded-2xl hover:scale-[1.01] hover:shadow-2xl hover:shadow-[#0f5c3a]/20 transition-all duration-300 active:scale-95 font-['Montserrat'] tracking-wide"
          >
            Salvar Alterações
          </button>
        </form>
      </div>
    </section>
  );
};

export default Profile;
