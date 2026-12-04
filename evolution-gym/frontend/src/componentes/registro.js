import { useState } from "react";
import { api } from "../img/api";

function Registro({ onvolver }) {

  const [form, setForm] = useState({
    rName: '',
    rApell: '',
    rCorreo: '',
    rContra: ''
  });

  const [msj, setMsj] = useState(null);

  const hadleCange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const hadleSumbit = async (e) => {
    e.preventDefault();

    const res = await api.registro(form);

    setMsj(res.error
      ? { tipo: 'error', texto: res.error }
      : { tipo: 'ok', texto: res.mensaje });

    if (!res.error) {
      setForm({
        rName: '',
        rApell: '',
        rCorreo: '',
        rContra: ''
      });
    }
  };

  return (
    <div className="registro">

      <div className="registro-tarjeta">

        <h1>EVOLUTION GYM</h1>

        <h2>Crear cuenta</h2>

        <p className="registro-descripcion">
          Regístrate y forma parte de nuestra comunidad.
        </p>

        <form onSubmit={hadleSumbit}>

          <div className="registro-campo">
            <label>Nombre</label>
            <input
              type="text"
              name="rName"
              value={form.rName}
              onChange={hadleCange}
              placeholder="Ingresa tu nombre"
              required
            />
          </div>

          <div className="registro-campo">
            <label>Apellidos</label>
            <input
              type="text"
              name="rApell"
              value={form.rApell}
              onChange={hadleCange}
              placeholder="Ingresa tus apellidos"
              required
            />
          </div>

          <div className="registro-campo">
            <label>Correo electrónico</label>
            <input
              type="email"
              name="rCorreo"
              value={form.rCorreo}
              onChange={hadleCange}
              placeholder="ejemplo@correo.com"
              required
            />
          </div>

          <div className="registro-campo">
            <label>Contraseña</label>
            <input
              type="password"
              name="rContra"
              value={form.rContra}
              onChange={hadleCange}
              placeholder="Ingresa tu contraseña"
              required
            />
          </div>

          <button type="submit" className="btn-registro">
            Registrarse
          </button>

        </form>

        {msj && (
          <p className={`registro-mensaje ${msj.tipo}`}>
            {msj.texto}
          </p>
        )}

        <div className="registro-volver">
          ¿Ya tienes una cuenta?
          <button type="button" onClick={onvolver}>
            Iniciar sesión
          </button>
        </div>

      </div>

    </div>
  );
}

export default Registro;