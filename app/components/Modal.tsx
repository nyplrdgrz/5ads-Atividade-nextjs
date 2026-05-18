"use client";
import { useEffect } from "react";

export default function Modal({ isOpen, onClose, children }:any) {
  // fechar com ESC
  useEffect(() => {
    function handleEsc(e:any) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className="flex items-center justify-center">

      <div className="absolute inset-0 bg-black/25 backdrop-blur-sm" onClick={onClose}/>

      <div className="relative bg- rounded-2xl shadow-xl w-[100%]">

        <button onClick={onClose} className="absolute right-2 p-2 text-gray-250 hover:text-black">X</button>

        {children}
      </div>
    </div>
  );
}