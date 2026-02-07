import React, { useState, useEffect } from 'react';
import { supabase } from '../clienteSupabase';
import { useNavigate } from 'react-router-dom';

function homepage() {

    {/* Estados para los campos del formulario */}
    const [user, setUser] = useState('');

    {/* Hook de navegación para redirigir después del inicio de sesión exitoso */}
    const navigate = useNavigate();

    useEffect(() => {
        const obtenerUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                setUser(user.email);
            } else {
                setUser('');
            }
        };

        obtenerUser();
    }, []);

    {/* Función para cerrar sesión del usuario */}
    const cerrarSesion = async () => {
        const { error } = await supabase.auth.signOut();
        if (error) {
            alert('Error al cerrar sesión: ' + error.message);
        } else {
            alert('Sesión cerrada exitosamente. ¡Hasta luego, ' + user + '!');
            navigate('/login');
        }
    };


  return (
    <>
    {/* Enlace a Bootstrap para estilos rápidos */}
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
        <div className="vh-100 vw-100 d-flex justify-content-center align-items-center" 
             style={{ background: 'linear-gradient(45deg, #07097c 0%, #c1dee6 100%)' }}>
            
            {/* Creamos la tarjeta de registro */}
            <div className="card shadow-lg p-5 text-center" 
                 style={{ borderRadius: '25px', border: 'none' }}>
                
                <div className="card-body">
                    
                    <h1 className="fw-bold display-5" style={{ color: '#423a3a' }}>
                        ¡Hola de nuevo! 
                    </h1>
                    <h2 className="mt-2 h5" style={{ color: '#07097c', wordBreak: 'break-all' }}>
                        {user}
                    </h2>
                    
                    <p className="text-muted mt-3">¡Qué alegría tenerte de vuelta por aquí!</p>

                    {/* Botón de cerrar sesión */}
                    <button className="btn btn-outline-danger mt-4" onClick={cerrarSesion}>
                        Cerrar Sesión
                    </button>
                </div>
            </div>
        </div>    
    </>
  );
}

export default homepage;