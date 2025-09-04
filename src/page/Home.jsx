"use client";
import { useState } from "react";

export default function Home() {
  const [mensaje, setMensaje] = useState("");

  const manejarClick = (textoBoton) => {
    setMensaje(`Clicaste el botón: ${textoBoton}`);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Vista Home</h1>
      <button onClick={() => manejarClick("Aceptar")}>Aceptar</button>
      <button onClick={() => manejarClick("Cancelar")}>Cancelar</button>
      <p>{mensaje}</p>
    </div>
  );
}
