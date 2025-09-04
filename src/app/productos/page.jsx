'use client';
import { useState, useEffect } from 'react';

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  // useEffect -> consumir la API al montar el componente
  useEffect(() => {
    fetch('https://fakestoreapi.com/products') // API de ejemplo
      .then((res) => res.json())
      .then((data) => {
        setProductos(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error al cargar productos:", error);
        setLoading(false);
      });
  }, []);

  // Renderizado condicional
  if (loading) {
    return <p className="text-center text-lg">Cargando productos...</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">Lista de Productos</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {productos.map((producto) => (
          <div
            key={producto.id}
            className="border rounded-xl p-4 shadow hover:shadow-lg transition"
          >
            <img
              src={producto.image}
              alt={producto.title}
              className="w-full h-40 object-contain mb-4"
            />
            <h2 className="text-lg font-semibold mb-2">{producto.title}</h2>
            <p className="text-gray-600 text-sm line-clamp-2">{producto.description}</p>
            <p className="mt-2 font-bold text-green-600">${producto.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
