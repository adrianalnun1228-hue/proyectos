import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { api } from '../img/api';

function Perfil() {

    const navigate = useNavigate();

    const cerrarSesion = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('usuario');
        navigate('/login');
    };

    const [datos, setDatos] = useState(null);
    const [msj, setMsj] = useState('');

    useEffect(() => {

        if (!localStorage.getItem('token')) {
            navigate('/login');
            return;
        }

        const cargarPerfil = async () => {
            const res = await api.perfil();

            if (res.error) {
                setMsj(res.error);
            } else {
                setDatos(res.datos);
            }
        };

        cargarPerfil();

    }, []);

    return (
        <div className="perfil">

            <h1>¡Bienvenido a Evolution Gym!</h1>

            <h2>Hola, {datos ? datos.nombre : '...'}</h2>

            <p className="perfil-descripcion">
                Nos alegra tenerte de vuelta.
            </p>

            {msj && <p className="perfil-error">{msj}</p>}

            {datos && (

                <div className="opciones-perfil">

                    <div className="opcion">
                        <h3>Mi perfil</h3>

                        <p><strong>Nombre:</strong> {datos.nombre}</p>
                        <p><strong>Apellidos:</strong> {datos.apellidos}</p>
                        <p><strong>Correo:</strong> {datos.correo}</p>
                    </div>

                    <div className="opcion">
                        <h3>Mis rutinas</h3>
                        <p>Consulta tus rutinas de entrenamiento.</p>
                    </div>

                    <div className="opcion">
                        <h3>Mi progreso</h3>
                        <p>Revisa el seguimiento de tu actividad.</p>
                    </div>

                </div>
            )}

            <button className="btn-cerrar" onClick={cerrarSesion}>
                Cerrar sesión
            </button>

        </div>
    );
}

export default Perfil;