This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


# Resumen de la clase – 06/08/2025
# Tema: Creación de un proyecto en React con Anaconda

# Preparación del entorno: Se utilizó Anaconda como entorno de trabajo para manejar dependencias y facilitar la organización del  proyecto.

# Dentro del entorno creado, se configuraron las herramientas necesarias para trabajar con Node.js y React.

# Creación del proyecto
# Se generó el proyecto con el comando: npx create-next-app my-react2

# Estructura del proyecto:
  # .next → Carpeta generada automáticamente al compilar (archivos de producción).
  # node_modules → Librerías y dependencias instaladas.
  # public → Archivos estáticos (imágenes, íconos, etc.).
  # src → Carpeta principal del código fuente.
  # .gitignore → Define qué archivos no subir a Git.
  # eslint.config.mjs → Configuración de reglas de estilo y buenas prácticas de código.
  # next-env.d.ts → Configuración de tipos para TypeScript en Next.js.
  # next.config.ts → Configuración personalizada del proyecto en Next.js.
  # package.json → Contiene dependencias, scripts y configuración del proyecto.
  # postcss.config.mjs → Configuración de PostCSS (para manejar estilos CSS).
  # README.md → Archivo de documentación del proyecto.
  # tsconfig.json → Configuración de TypeScript.

# Ejecución del proyecto: npm run dev / http://localhost:3000/.

# Configuración de layout y page:
   # Estructura en app/

# Dentro de la carpeta app se encuentran:
  # components/ → carpeta para guardar componentes reutilizables.
  # contactos/ → módulo o página adicional.
  # favicon.ico → ícono de la página.
  # globals.css → estilos globales.
  # layout.tsx → estructura base de la aplicación (plantilla).
  # page.tsx → página principal (vista Home).

# Conclusión:
  # Se aprendió a crear un proyecto en React/Next.js con Anaconda como entorno de control.
  # Se exploró la estructura inicial del proyecto, entendiendo la función de cada carpeta y archivo principal.
  # El objetivo fue dejar listo el ambiente para continuar con el desarrollo en siguientes clases.



# Resumen de la clase – 13/08/2025
# Tema: Creación de componentes reutilizables en React (Next.js)

# Carpeta components/
  # Se creó la carpeta components dentro de app/ para organizar componentes reutilizables.
  # Dentro de ella se añadieron:
  # boton.jsx → componente de botón personalizado.
  # first.jsx → (seguramente primer componente de prueba o demostración).

# Conclusión de la clase:

# Ese día aprendí:
  # A crear y organizar componentes dentro de la carpeta components/.
  # A desarrollar un botón reutilizable con propiedades dinámicas (texto y onClick).
  # A usar Tailwind CSS para estilizar el componente con efectos modernos e interactivos.


# Resumen de la clase – 20/08/2025
# Tema: Nuevas vistas y uso de efectos en React

# Carpeta page/
  # Se creó una carpeta llamada page (distinta de app/page.tsx).
  # Dentro de esta carpeta se guardaron vistas adicionales:
  # vistaEffect.jsx → usada para trabajar con hooks de efecto (useEffect).
  # vistanueva.jsx → creada como una nueva pantalla o ejemplo de vista.

# vistaEffect.jsx
  # Este ejercicio fue clave para aprender el uso de useEffect en React y cómo se combina con useState para escuchar cambios de estado y reaccionar a ellos.

# Así, en la clase del 20/08/2025 se trabajaron dos ejemplos fundamentales:
  # vistaEffect.jsx → manejo de efectos secundarios (useEffect).
  # vistanueva.jsx → manejo de estados básicos (useState) con un contador.

  # Repaso Clase completa:

# Estructura de carpetas en Next.js 13+ (app router)
  # app/page.tsx → página principal.
  # app/contacto/page.tsx → crea la ruta /contacto.
  # Cada carpeta dentro de app/ con un page.tsx representa una ruta.

# Componentes
  # Crear funciones con export default function.
  # Props (props.texto, {texto} destructuring).
  # Reutilización de componentes.

# Estado (useState)
  # Para manejar valores del formulario o cambios en botones: const [valor, setValor] = useState("");

# Formularios
  # Input con value y onChange.
  # Campos con required.
  # Manejo de evento onSubmit.

# Eventos
  # onClick, onChange, onSubmit.

# Estilos
  # Inline styles (style={{}}).
  # O con Tailwind (si tu proyecto ya lo tiene configurado).

# Ejemplo de Código Guía — Formulario de Contacto:
  # Crea un archivo en tu ruta: 📂 src/app/contacto/page.tsx


# Renderizado:





