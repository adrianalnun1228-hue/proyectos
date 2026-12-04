import logo from './img/cuyo.png';
import './App.css';

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import Admin from './componentes/admin';
import Index from './componentes';
import Perfil from './componentes/perfil';
import Registro from './componentes/registro';
import Login from './componentes/login';
import Tienda from './componentes/tienda';

function App() {
  return (
    <div className="App">

      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h2>EVOLUTION GYM</h2>
      </header>

      <BrowserRouter>

        <nav className='menu_principal'>
          <p>Menu principal</p>

          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/tienda">Tienda</Link></li>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/registro">Registro</Link></li>
            <li><Link to="/perfil">Perfil</Link></li>
          </ul>
        </nav>

        <Routes>
          <Route path='/' element={<Index />} />
          <Route path='/tienda' element={<Tienda />} />
          <Route path='/login' element={<Login />} />
          <Route path='/registro' element={<Registro />} />
          <Route path='/perfil' element={<Perfil />} />
          <Route path='/admin' element={<Admin />} />
        </Routes> 

      </BrowserRouter>

      <main className='contenedor_principal'>
      </main>

      <footer>
        <p>pie de pagina</p>
      </footer>

    </div>
  );
}

export default App;