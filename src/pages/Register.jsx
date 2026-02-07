import React, { useState } from 'react';
import { supabase } from '../clienteSupabase';
import { useNavigate } from 'react-router-dom'; 

function Register() {

    {/* Estados para los campos del formulario */}

    const [nombre, setNombre] = useState('');
    const [genero, setGenero] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    {/* Hook de navegación para redirigir después del registro exitoso */}
    const navigate = useNavigate();


    {/* Función para manejar el registro del usuario */}
    const registro = async (e) => {
        e.preventDefault();

        const { data,error } = await supabase.auth.signUp({
            email: email,
            password: password,
            options: {
                data: {
                    nombre: nombre,
                    genero: genero
                }
            }
        });

        if (error) {
            alert('Error al registrar: ' + error.message);
        } else {
            alert('Registro exitoso. Por favor, verifica tu correo para activar tu cuenta.');
            navigate('/login');
        }
    };

  return (
    <>  
        {/* Enlace a Bootstrap para estilos rápidos */}
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
        
        <div className="vh-100 vw-100 d-flex justify-content-center align-items-center" 
             style={{ background: 'linear-gradient(45deg, #07097c 0%, #c1dee6 100%)', overflowY: 'auto', padding: '20px 0' }}>
            
            {/* Creamos la tarjeta de registro */}
            <div className="card shadow-lg p-4 my-auto" 
                 style={{ borderRadius: '25px', border: 'none', maxWidth: '500px', width: '100%' }}>
                
                <div className="card-body">
                    <h1 className="fw-bold text-center mb-4" style={{ color: '#423a3a' }}>
                        Crear Cuenta
                    </h1>
                    
                    <form onSubmit={registro}>
                        {/* Nombre */}
                        <div className="mb-3">
                            <label className="form-label fw-bold" style={{ color: '#07097c' }}>Nombre:</label>
                            <input type="text" className="form-control" placeholder="Tu nombre..." required onChange={(e) => setNombre(e.target.value)} style={{ borderRadius: '10px' }} />
                        </div>

                        {/* Género */}
                        <div className="mb-3">
                            <label className="form-label fw-bold d-block" style={{ color: '#07097c' }}>Género:</label>
                            <div className="d-flex gap-3">
                                <div className="form-check">
                                    <input className="form-check-input" type="radio" name="genero" id="hombre" value="hombre" required onChange={(e) => setGenero(e.target.value)} />
                                    <label className="form-check-label" htmlFor="hombre">Hombre</label>
                                </div>
                                <div className="form-check">
                                    <input className="form-check-input" type="radio" name="genero" id="mujer" value="mujer" onChange={(e) => setGenero(e.target.value)} />
                                    <label className="form-check-label" htmlFor="mujer">Mujer</label>
                                </div>
                                <div className="form-check">
                                    <input className="form-check-input" type="radio" name="genero" id="otro" value="otro" onChange={(e) => setGenero(e.target.value)} />
                                    <label className="form-check-label" htmlFor="otro">Otro</label>
                                </div>
                            </div>
                        </div>

                        {/* Email */}
                        <div className="mb-3">
                            <label className="form-label fw-bold" style={{ color: '#07097c' }}>Correo Electrónico:</label>
                            <input type="email" className="form-control" placeholder="ejemplo@correo.com" required onChange={(e) => setEmail(e.target.value)} style={{ borderRadius: '10px' }} />
                        </div>

                        {/* Password */}
                        <div className="mb-4">
                            <label className="form-label fw-bold" style={{ color: '#07097c' }}>Contraseña:</label>
                            <input type="password" className="form-control" placeholder="Mínimo 6 caracteres" required onChange={(e) => setPassword(e.target.value)} style={{ borderRadius: '10px' }} />
                        </div>

                            {/* Botón de registro */}
                        <button type="submit" className="btn w-100 shadow-sm fw-bold" 
                                style={{ background: '#07097c', color: 'white', borderRadius: '10px', padding: '12px' }}>
                            Registrar
                        </button>
                    </form>

                        {/* Enlace para ir a login si ya tiene cuenta */}
                    <p className="text-center mt-3 text-muted small">
                        ¿Ya tienes cuenta? <span className="text-primary" style={{ cursor: 'pointer', fontWeight: 'bold' }} onClick={() => navigate('/login')}>Inicia sesión</span>
                    </p>
                </div>
            </div>
        </div>   
    </>
  )
}

export default Register