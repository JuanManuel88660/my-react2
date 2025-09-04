'use client';

import React, { useState } from 'react';

export default function Home() {
  const [agree, setAgree] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agree) {
      alert('Debes aceptar los términos y condiciones.');
      return;
    }
    alert('Cuenta creada con éxito.');
  };

  return (
    <main
      style={{
        height: '100vh',
        backgroundImage:
          'url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.75)',
          padding: '40px',
          borderRadius: '12px',
          width: '100%',
          maxWidth: '400px',
          color: '#fff',
          textAlign: 'center'
        }}
      >
        <h1 style={{ marginBottom: '20px', fontSize: '28px' }}>
          Crear una cuenta
        </h1>

        <input type="text" placeholder="Primer Nombre" required style={inputStyle} />
        <input type="text" placeholder="Apellido" required style={inputStyle} />
        <input type="email" placeholder="Email" required style={inputStyle} />
        <input type="password" placeholder="Contraseña" required style={inputStyle} />

        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px', fontSize: '14px' }}>
          <input
            type="checkbox"
            checked={agree}
            onChange={() => setAgree(!agree)}
            style={{ marginRight: '8px' }}
          />
          <span>Acepta los Terminos y Condiciones</span>
        </div>

        <button type="submit" style={buttonStyle("#7c4dff")}>
          Crear una cuenta
        </button>

        <button
          type="button"
          onClick={() => window.open('https://mail.google.com', '_blank')}
          style={buttonStyle("#db4437")}
        >
          <img src="https://upload.wikimedia.org/wikipedia/commons/4/4e/Gmail_Icon.png" alt="Gmail" style={{ width: '20px', height: '20px' }} />
          Continue con Gmail
        </button>

        <button
          type="button"
          onClick={() => window.open('https://appleid.apple.com', '_blank')}
          style={buttonStyle("#000")}
        >
          <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" alt="Apple" style={{ width: '20px', height: '20px' }} />
          Continue con Apple
        </button>
      </form>
    </main>
  );
}

const inputStyle = {
  width: '100%',
  padding: '10px',
  marginBottom: '15px',
  borderRadius: '6px',
  border: 'none'
};

const buttonStyle = (color: string) => ({
  width: '100%',
  padding: '12px',
  backgroundColor: color,
  color: '#fff',
  fontSize: '16px',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
  marginBottom: '10px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px'
});

