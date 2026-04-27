import NavBar from "../components/NavBar";

export default function Galeria() {
  return (
   <div className="text-gray-400">
      <NavBar />
      <main className="flex flex-col p-5 items-center">
        <h1 className="text-2xl font-bold text-white mb-8">Galeria de Cachorros</h1>
            <div className="grid grid-cols-2 gap-6">
          <img src="https://i.imgur.com/M8kdwXO.jpeg" alt="Imagem 1" className="w-80 h-100 rounded-xl border border-gray-800 hover:scale-102"/>
          <img src="https://i.imgur.com/JJz4jQZ.jpeg" alt="Imagem 2" className="w-80 h-100 rounded-xl border border-gray-800 hover:scale-102"/>
          <img src="https://i.imgur.com/TXCmvN7.jpeg" alt="Imagem 3" className="w-80 h-100 rounded-xl border border-gray-800 hover:scale-102"/>
          <img src="https://i.imgur.com/UvuVBcI.jpeg" alt="Imagem 4" className="w-80 h-100 rounded-xl border border-gray-800 hover:scale-102"/>
          <img src="https://i.imgur.com/Kz2kxHh.jpeg" alt="Imagem 5" className="w-80 h-100 rounded-xl border border-gray-800 hover:scale-102"/>
          <img src="https://i.imgur.com/PBBkbwa.jpeg" alt="Imagem 6" className="w-80 h-100 rounded-xl border border-gray-800 hover:scale-102"/>
          <img src="https://i.imgur.com/RdIsygX.jpeg" alt="Imagem 7" className="w-80 h-100 rounded-xl border border-gray-800 hover:scale-102"/>
          <img src="https://i.imgur.com/wNLqJeW.jpeg" alt="Imagem 8" className="w-80 h-100 rounded-xl border border-gray-800 hover:scale-102"/>
            </div>
      </main>
    </div>
  );
}