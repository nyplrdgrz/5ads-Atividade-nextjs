import NavBar from "./components/NavBar";
export default function Home() {
  return (
    <div className="bg-black text-gray-400 min-h-screen">
      <NavBar />
      <main className="flex flex-col items-center justify-center p-10">
        <h1 className="text-4xl font-bold text-white mb-4">Adote seu cachorro agora!</h1>
        <h2 className="text-xl font-bold text-gray-400 mb-5">Lar de cachorrinhos</h2>

        <div className="w-full">
          <h3 className="text-2xl font-bold text-white text-center mb-10">TODOS CACHORROS DISPONIVEIS!!!!</h3>
          <div className="grid grid-cols-4 gap-6">

            <div className="flex items-center flex-col">
              <img src="https://i.imgur.com/M8kdwXO.jpeg"
              className="w-50 h-50 rounded-xl"/>
              <p className="text-white font-semibold mt-1 text-lg">Jorjão</p>
            </div>

            <div className="flex items-center flex-col ">
              <img src="https://i.imgur.com/JJz4jQZ.jpeg"
              className="w-50 h-50 rounded-xl"/>
              <p className="text-white font-semibold mt-1 text-lg">Megan</p>
            </div>

            <div className="flex items-center flex-col">
              <img src="https://i.imgur.com/TXCmvN7.jpeg"
              className="w-50 h-50 rounded-xl border border-gray-800"/>
              <p className="text-white font-semibold mt-1 text-lg">Barney</p>
            </div>

            <div className="flex flex-col items-center">
              <img src="https://i.imgur.com/UvuVBcI.jpeg"
              className="w-50 h-50 rounded-xl border border-gray-800" />
              <p className="text-white font-semibold mt-1 text-lg">Alana</p>
            </div>

            <div className="flex items-center flex-col">
              <img src="https://i.imgur.com/Kz2kxHh.jpeg"
              className="w-50 h-50 rounded-xl border border-gray-800" />
              <p className="text-white font-semibold mt-1 text-lg">Adamastor</p>
            </div>

            <div className="flex flex-col items-center">
              <img src="https://i.imgur.com/PBBkbwa.jpeg"
              className="w-50 h-50 rounded-xl border border-gray-800" />
              <p className="text-white font-semibold mt-1 text-lg">Belinha</p>
            </div>

            <div className="flex flex-col items-center">
              <img src="https://i.imgur.com/RdIsygX.jpeg"
              className="w-50 h-50 rounded-xl border border-gray-800" />
              <p className="text-white font-semibold mt-1 text-lg">Camarelo (sim)</p>
            </div>

            <div className="flex flex-col items-center">
              <img src="https://i.imgur.com/wNLqJeW.jpeg"
              className="w-50 h-50 rounded-xl border border-gray-800" />
              <p className="text-white font-semibold mt-1 text-lg">Jurandir</p>
            </div>
          </div>
        </div>


      </main>
    </div>
  );
}