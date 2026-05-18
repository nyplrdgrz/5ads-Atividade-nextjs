"use client";
import { useState } from "react";
import Modal from "../components/Modal";
import NavBar from "../components/NavBar";

export default function Form() {
  const [open, setOpen] = useState(true);

  const [formData, setFormData] = useState({
    nome: "",
    nome_cachorro: "",
    email: "",
    justificativa: "",
});

function handleChange(e: any) {
  setFormData({
      ...formData,
      [e.target.name]: e.target.value,
  });
}

function limparFormulario() {
  setFormData({
      nome: "",
      nome_cachorro: "",
      email: "",
      justificativa: "",
  });
}

function enviarDados(e: any) {
  e.preventDefault();
  alert(
    `Nome: ${formData.nome} Nome Cachorro: ${formData.nome_cachorro} Email: ${formData.email} Justificativa: ${formData.justificativa}`
  );
  setOpen(false);
  limparFormulario();
}

  return (
    <div className="text-gray-400">
      <NavBar />
      <div className="flex flex-col items-center justify-center p-10">
      <Modal isOpen={open} onClose={() => setOpen(false)}>
        <form onSubmit={enviarDados} className="p-6 rounded-lg border border-gray-800 w-125 ">
          <div className="flex justify-center">
            <img src="https://i.imgur.com/N4QbFJ9.png" alt="Imagem dog" className="w-30 h-30 p-2 rounded-full"/>
          </div>
          
          <h1 className="mb-5 text-2xl font-bold flex justify-center text-white text-center">CADASTRO DE ADOÇÃO</h1>
          <input type="text" name="nome" value={formData.nome} onChange={handleChange} placeholder="Digite seu nome" className="bg-black border border-gray-800 p-2 rounded mb-4 w-full text-gray-400" />
          <input type="text" name="nome_cachorro" value={formData.nome_cachorro} onChange={handleChange} placeholder="Digite o nome do cachorro" className="bg-black border border-gray-800 p-2 rounded mb-4 w-full text-gray-400" />
          <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Digite seu contato (email)" className="bg-black border border-gray-800 p-2 rounded mb-4 w-full text-gray-400" />
          <textarea placeholder="Digite sua mensagem de justificativa" name="justificativa" value={formData.justificativa} onChange={handleChange} className="bg-black border border-gray-800 p-2 rounded mb-4 w-full text-gray-400" rows={3}></textarea>

          <button type="submit" className="bg-green-600 text-black px-2 py-1 rounded w-full hover:text-white">Enviar</button>
        </form>
        </Modal>
      </div>
    </div>
    
  );
}