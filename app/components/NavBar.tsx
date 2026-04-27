import Link from "next/link";

export default function NavBar() {
  return (
     <nav className="bg-black-950 flex justify-center text-gray-400 border-gray-800 p-3 gap-5 flex border-b border-gray-800">
      <Link href="/" className="hover:text-green-400 transition">Home</Link>
      <Link href="/galeria" className="hover:text-green-400 transition">Galeria</Link>
      <Link href="/formulario" className="hover:text-green-400 transition">Formulário</Link>
      <Link href="/sobre" className="hover:text-green-400 transition">Sobre</Link>
    </nav>
  );
}   