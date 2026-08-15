import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from '../styles/Pages.module.scss';

function Login() {
    const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth(); 
  const navigate = useNavigate();
  const location = useLocation();


  const from = location.state?.from?.pathname || '/';

const handleSubmit = (e) => {
    e.preventDefault();
    login({ nombre }); 
    navigate(from, { replace: true }); 
  };

  return (
    <div className={styles.modalContainer}>
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleSubmit} className={styles.form}>

                        <div className={styles.inputGroup}>
                  <label htmlFor="email">Nombre</label>
                  <input 
                    type="text" 
                    id="nombre" 
                    value={nombre} 
                    onChange={(e) => setNombre(e.target.value)} 
                    required 
                    placeholder="Ej.: Juan Perez"
                  />
                </div>


                <div className={styles.inputGroup}>
                  <label htmlFor="email">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    required 
                    placeholder="tu@email.com"
                  />
                </div>
      
                <div className={styles.inputGroup}>
                  <label htmlFor="password">Contraseña</label>
                  <input 
                    type="password" 
                    id="password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required 
                    placeholder="••••••••"
                  />
                </div>
      
                <button type="submit" className={styles.submitButton}>
                  Ingresar
                </button>
              </form>
    </div>
  );
}

export default Login;