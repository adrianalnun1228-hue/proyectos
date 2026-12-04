import './index.css';
import { Link } from 'react-router-dom';
import gym from '../img/gym.png';
import gym2 from '../img/gym2.png';
import gym3 from '../img/gym3.png';

function Index() {
    return (
        <div className="index">

            {/* INICIO */}
            <section className="inicio">
                <div className="imagen-inicio">
                    <img src={gym} />
                </div>

                <div className="contenido-inicio">
                    <h1>EVOLUTION GYM</h1>
                    <p>
                        Supera tus límites y alcanza tus objetivos.
                        ¡Tu evolución comienza hoy!
                    </p>
                    <Link to="/registro" className="boton-principal">
                        Registrarme
                    </Link>
                    <a href="#planes" className="boton-secundario">
                        Ver planes
                    </a>
                </div>
            </section>

            {/* SERVICIOS */}
            <section className="servicios" id="servicios">
                <h2>NUESTROS SERVICIOS</h2>
                <div className="contenedor-servicios">
                    <div className="servicio">
                        <h3>Entrenamiento</h3>
                        <p>Desarrolla tu fuerza y masa muscular.</p>
                    </div>

                    <div className="servicio">
                        <h3>Nutricion</h3>
                        <p>Mejora tu alimentacion.</p>
                    </div>

                    <div className="servicio">
                        <h3>Entrenamiento personalizado</h3>
                        <p>Entrena de acuerdo con tus objetivos.</p>
                    </div>

                    <div className="servicio">
                        <h3>Asesoría deportiva</h3>
                        <p>Recibe orientación durante tus entrenamientos.</p>
                    </div>

                </div>

            </section>

            {/* PLANES */}
            <section className="planes" id="planes">

                <h2>NUESTROS PLANES</h2>

                <div className="contenedor-planes">
                    <div className="plan">
                        <h3>BÁSICO</h3>
                        <h2>Consultar</h2>
                        <p>Acceso al gimnasio.</p>
                        <p>consultas de nutricion.</p>
                        <Link to="/registro">Registrarme</Link>
                    </div>

                    <div className="plan">
                        <h3>PREMIUM</h3>
                        <h2>Consultar</h2>
                        <p>Acceso al gimnasio.</p>
                        <p>Asesoría deportiva.</p>
                        <p>Rutinas personalizadas.</p>
                        <Link to="/registro">Registrarme</Link>
                    </div>

                    <div className="plan">
                        <h3>VIP</h3>
                        <h2>Consultar</h2>
                        <p>Todos los beneficios Premium.</p>
                        <p>Entrenamiento personalizado.</p>
                        <p>consultas de nutricion.</p>
                        <Link to="/registro">Registrarme</Link>
                    </div>

                </div>
            </section>

            {/* GALERÍA */}

            <section className="galeria" id="galeria">
              <h2>NUESTRAS INSTALACIONES</h2>
              <div className="galeria-contenedor">
                <img src={gym3} alt="Instalaciones del gimnasio" />
                <img src={gym2} alt="instalaciones" />
              </div>
            </section>

            {/* POR QUÉ ELEGIRNOS */}
            <section className="elegirnos">
                <h2>¿POR QUÉ ELEGIRNOS?</h2>
                <div className="contenedor-servicios">

                    <div className="servicio">
                        <h3>Equipamiento moderno</h3>
                        <p>Contamos con equipo para tus entrenamientos.</p>
                    </div>

                    <div className="servicio">
                        <h3>Ambiente agradable</h3>
                        <p>Entrena en un espacio cómodo.</p>
                    </div>

                    <div className="servicio">
                        <h3>Atención personalizada</h3>
                        <p>Te ayudamos a alcanzar tus objetivos.</p>
                    </div>
                </div>
            </section>

            {/* CONTACTO */}

            <section className="contacto" id="contacto">
                <h2>CONTÁCTANOS</h2>
                <p>Teléfono: 4423547198</p>
                <p>Horario: Lunes a sábado.</p>
            </section>
        </div>
    );
}

export default Index;