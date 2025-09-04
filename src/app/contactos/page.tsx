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
          Create Account
        </h1>

        {/* Primer nombre */}
        <input
          type="text"
          placeholder="First Name"
          required
          style={{
            width: '100%',
            padding: '10px',
            marginBottom: '15px',
            borderRadius: '6px',
            border: 'none'
          }}
        />

        {/* Primer apellido */}
        <input
          type="text"
          placeholder="Last Name"
          required
          style={{
            width: '100%',
            padding: '10px',
            marginBottom: '15px',
            borderRadius: '6px',
            border: 'none'
          }}
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          required
          style={{
            width: '100%',
            padding: '10px',
            marginBottom: '15px',
            borderRadius: '6px',
            border: 'none'
          }}
        />

        {/* Contraseña */}
        <input
          type="password"
          placeholder="Password"
          required
          style={{
            width: '100%',
            padding: '10px',
            marginBottom: '10px',
            borderRadius: '6px',
            border: 'none'
          }}
        />

        {/* Aceptar términos */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '20px',
            fontSize: '14px'
          }}
        >
          <input
            type="checkbox"
            checked={agree}
            onChange={() => setAgree(!agree)}
            style={{ marginRight: '8px' }}
          />
          <span>I agree to the terms & conditions</span>
        </div>

        {/* Botón principal */}
        <button
          type="submit"
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: '#7c4dff',
            color: '#fff',
            fontSize: '16px',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            marginBottom: '20px'
          }}
        >
          Create account
        </button>

        {/* Botón Gmail */}
        <button
          type="button"
          onClick={() => window.open('https://mail.google.com', '_blank')}
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: '#db4437',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            marginBottom: '10px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/4/4e/Gmail_Icon.png"
            alt="Gmail"
            style={{ width: '20px', height: '20px' }}
          />
          Continue with Gmail
        </button>

        {/* Botón Apple */}
        <button
          type="button"
          onClick={() => window.open('https://appleid.apple.com', '_blank')}
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: '#000',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"
            alt="Apple"
            style={{ width: '20px', height: '20px' }}
          />
          Continue with Apple
        </button>
      </form>
    </main>
  );
}