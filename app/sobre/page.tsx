import NavBar from "../components/NavBar";

export default function Sobre() {
  return (
    <div>
      <NavBar />
      <main className="flex items-center justify-center text-center p-10">
        <img src="https://i.imgur.com/JNDmwwK.png" alt="Foto Steam happy" className="rounded-xl w-40 h-40 object-cover border border-gray-800 m-4"/>
        <p className="text-xl text-gray-400">Em oferecimento RoDrIgUeSsss!!!</p>
      </main>
    </div>
  );
}