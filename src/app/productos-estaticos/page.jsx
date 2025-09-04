"use client";

export default function ProductosEstaticos() {
  const productos = [
    {
      id: 1,
      nombre: "Laptop",
      precio: 2500,
      imagen:
        "https://s3.us-east-2.amazonaws.com/ccp-prd-s3-uploads/2022/6/30/a751cb634fcf303a18782f156241b52c0d11822e.png",
    },
    {
      id: 2,
      nombre: "Smartphone",
      precio: 1200,
      imagen:
        "https://storage.comprasmartphone.com/smartphones/apple-iphone-16.png",
    },
    {
      id: 3,
      nombre: "Audífonos",
      precio: 300,
      imagen:
        "https://www.steren.com.pa/media/catalog/product/cache/0236bbabe616ddcff749ccbc14f38bf2/image/20986abca/audifonos-bluetooth-con-bateria-de-hasta-30-h.jpg",
    },
    {
      id: 4,
      nombre: "Teclado Mecánico",
      precio: 450,
      imagen:
        "https://tiendaintelmax.net/images/productos/TEG0337.jpg",
    },
    {
      id: 5,
      nombre: "Monitor 4K",
      precio: 1800,
      imagen:
        "https://cdn.pixabay.com/photo/2015/01/21/14/14/apple-606761_1280.jpg",
    },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Productos Estáticos
      </h1>
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {productos.map((p) => (
          <li
            key={p.id}
            className="border rounded-lg p-4 shadow hover:shadow-lg transition"
          >
            <img
              src={p.imagen}
              alt={p.nombre}
              className="w-full h-40 object-cover rounded mb-3"
            />
            <h2 className="text-lg font-semibold">{p.nombre}</h2>
            <p className="text-green-600 font-bold">${p.precio}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
