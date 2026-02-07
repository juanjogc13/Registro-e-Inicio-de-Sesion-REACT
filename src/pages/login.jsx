import React, { useState } from 'react';
import { supabase } from '../clienteSupabase';
import { useNavigate } from 'react-router-dom'; 

function login() {
    {/* Estados para los campos del formulario */}
    const [ email, setEmail] = useState('');
    const [ password, setPassword] = useState('');

    {/* Hook de navegación para redirigir después del inicio de sesión exitoso */}
    const Navigate = useNavigate();

    {/* Función para manejar el inicio de sesión del usuario */}
    const iniciarSesion = async (e) => {
        e.preventDefault();
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) {
            alert('Error al iniciar sesión: ' + error.message);
        } else {
            alert('Inicio de sesión exitoso. Bienvenido, ' + data.user.email);
            Navigate('/homepage');
        }
    };

  return (
    <>
        {/* Enlace a Bootstrap para estilos rápidos */}
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
      
      
      <div className="vh-100 vw-100 d-flex justify-content-center align-items-center" 
           style={{ background: 'linear-gradient(45deg, #07097c 0%, #c1dee6 100%)' }}>
        
        {/* Creamos la tarjeta de registro */}
        <div className="card shadow-lg p-5" 
             style={{ borderRadius: '25px', border: 'none', maxWidth: '450px', width: '100%' }}>
            
            <div className="card-body">
                <h1 className="fw-bold text-center mb-4" style={{ color: '#423a3a' }}>
                    Iniciar Sesión
                </h1>
                
                <form onSubmit={iniciarSesion}>
                    <div className="mb-3">
                        <label className="form-label fw-bold" style={{ color: '#07097c' }}>Correo Electrónico:</label>
                        <input 
                            type="email" 
                            className="form-control" 
                            placeholder="nombre@ejemplo.com" 
                            style={{ borderRadius: '10px' }}
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                        />
                    </div>

                    <div className="mb-4">
                        <label className="form-label fw-bold" style={{ color: '#07097c' }}>Contraseña:</label>
                        <input 
                            type="password" 
                            className="form-control" 
                            placeholder="Tu contraseña" 
                            style={{ borderRadius: '10px' }}
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                        />
                    </div>
                    
                        {/* Botón de inicio de sesión */}
                    <button 
                        type="submit" 
                        className="btn w-100 shadow-sm fw-bold" 
                        style={{ 
                            background: '#07097c', 
                            color: 'white', 
                            borderRadius: '10px',
                            padding: '12px' 
                        }}
                    >
                        Acceder
                    </button>
                </form>
            </div>
        </div>
      </div> 
    </>
  );
}

export default login;