"use client";
import { useState } from "react";

export default function Page() {
  const [tareas, setTareas] = useState([
    "Estudiar React",
    "Hacer ejercicio",
    "Leer un libro",
  ]);
  const [nuevaTarea, setNuevaTarea] = useState("");

  const agregarTarea = () => {
    if (nuevaTarea.trim() === "") return;
    setTareas([...tareas, nuevaTarea]);
    setNuevaTarea("");
  };

  const eliminarTarea = (index) => {
    setTareas(tareas.filter((_, i) => i !== index));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h1>Lista de Tareas</h1>

      <input
        type="text"
        value={nuevaTarea}
        onChange={(e) => setNuevaTarea(e.target.value)}
        placeholder="Nueva tarea"
      />
      <button onClick={agregarTarea}>Agregar</button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tareas.map((tarea, index) => (
          <li
            key={index}
            style={{
              margin: "10px",
              padding: "10px",
              border: "1px solid gray",
              borderRadius: "8px",
            }}
          >
            {tarea}
            <button
              onClick={() => eliminarTarea(index)}
              style={{ marginLeft: "10px" }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
