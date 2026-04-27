import NavBar from "../components/NavBar";

export default function Form() {
  return (
    <div className="text-gray-400">
      <NavBar />
      <div className="flex flex-col items-center justify-center p-10">


        <form className="p-6 rounded-lg border border-gray-800 w-125 ">
          <div className="flex justify-center">
            <img src="https://i.imgur.com/N4QbFJ9.png" alt="Imagem dog" className="w-30 h-30 p-2 rounded-full"/>
          </div>
          
          <h1 className="mb-5 text-2xl font-bold flex justify-center text-white text-center">FORMULÁRIO DE ADOÇÃO</h1>
          <input type="text" placeholder="Digite seu nome" className="bg-black border border-gray-800 p-2 rounded mb-4 w-full text-gray-400" />
          <input type="text" placeholder="Digite o nome do cachorro" className="bg-black border border-gray-800 p-2 rounded mb-4 w-full text-gray-400" />
          <input type="email" placeholder="Digite seu contato (email)" className="bg-black border border-gray-800 p-2 rounded mb-4 w-full text-gray-400" />
          <textarea placeholder="Digite sua mensagem de justificativa" className="bg-black border border-gray-800 p-2 rounded mb-4 w-full text-gray-400" rows={3}></textarea>

          <button type="submit" className="bg-green-600 text-black px-2 py-1 rounded w-full hover:text-white">Enviar</button>
        </form>
      </div>
    </div>
  );
}