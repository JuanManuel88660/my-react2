import Navbar from "./components/Navbar";
import "./globals.css";
import { ReactNode } from "react";

// Opción 1: tipar el children
interface RootLayoutProps {
  children: ReactNode;
}

// Ejemplo con arrays y map
const numeros: number[] = [1, 2, 3, 4, 5];
const dobles: number[] = numeros.map((n) => n * 2);
// Resultado: [2, 4, 6, 8, 10]

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <main>{children}</main>

        {/* Ejemplo renderizando la lista */}
        <section>
          <h2>Lista de números dobles</h2>
          <ul>
            {dobles.map((num, index) => (
              <li key={index}>{num}</li>
            ))}
          </ul>
        </section>
      </body>
    </html>
  );
}

