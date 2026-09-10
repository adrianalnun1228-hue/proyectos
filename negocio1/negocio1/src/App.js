import logo from './/img/cuyo.png';
import './App.css';

import "bootstrap/dist/css/bootstrap.min.css";

import "bootstrap/dist/js/bootstrap.bundle.min.js";

/*importamos librerias para crear enlaces simbolicos de los componentes*/
import {BrowserRouter, Routes, Route} from 'react-router-dom';


/*importamos los componentes*/
import Index from './componentes';
import Perfil from './componentes/perfil';
import Registro from './componentes/registro';
import Login from './componentes/login';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h2>
          EVOLUTION GYM
        </h2>
      </header>
      <BrowserRouter>
      <nav className='menu_principal'>
        <p>
          Menu principal
        </p>
        <ul>
          <li>
            <a href="/">
              Inicio
            </a>
          </li>
          <li>
            <a href="/login">
              Login
            </a>
          </li>
          <li>
            <a href="/registro">
              Registro
            </a>
          </li>
          <li>
            <a href="/perfil">
              Perfil
            </a>
          </li>
        </ul>
      </nav>
        <Routes>
          <Route path='/' element={<Index/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/registro' element={<Registro/>}/>
          <Route path='/perfil' element={<Perfil/>}/>
        </Routes>
      </BrowserRouter>
      <main className='contenedor_principal'>
       
      </main>
      <footer>
        <p>
          pie de pagina
        </p>
      </footer>
    </div>
  );
}

export default App;
