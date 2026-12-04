import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../img/api';
import gym from '../img/gym.png';

function Login() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        rCorreo: '',
        rContra: ''
    });

    const [msj, setMsj] = useState(null);

    const hadleCange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const hadleSumbit = async (e) => {
        e.preventDefault();

        const res = await api.login(form);

        if (res.error) {
            setMsj({ tipo: 'error', texto: res.error });
        } else {
            localStorage.setItem('token', res.token);
            localStorage.setItem('usuario', res.usuario);
            localStorage.setItem('tipo', res.tipo);

            setMsj({ tipo: 'ok', texto: res.mensaje });

            if (res.tipo === 'admin') {
                navigate('/admin');
            } else {
                navigate('/perfil');
            }
        }
    };

    return (
        <div className="login">

            {/* IMAGEN */}

            <div className="imagen-login">
                <img src={gym} alt="Evolution Gym" />
            </div>

            {/* FORMULARIO */}

            <div className="formulario-login">
                <h1>EVOLUTION GYM</h1>
                <h2>Bienvenido</h2>
                <p>Inicia sesión para continuar</p>

                <form onSubmit={hadleSumbit}>

                    <div className="form-group">
                        <label htmlFor="rCorreo">Correo electrónico:</label>
                        <input
                            type="email"
                            id="rCorreo"
                            name="rCorreo"
                            placeholder="Ingresa tu correo"
                            value={form.rCorreo}
                            onChange={hadleCange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="rContra">Contraseña:</label>
                        <input
                            type="password"
                            id="rContra"
                            name="rContra"
                            placeholder="Ingresa tu contraseña"
                            value={form.rContra}
                            onChange={hadleCange}
                            required
                        />
                    </div>

                    <button type="submit" className="btn-login">
                        Iniciar sesión
                    </button>

                </form>

                {msj && (
                    <p className={msj.tipo}>
                        {msj.texto}
                    </p>
                )}

                <div className="registro-login">
                    <p>¿No tienes una cuenta?</p>
                    <Link to="/registro">
                        Regístrate aquí
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Login;
