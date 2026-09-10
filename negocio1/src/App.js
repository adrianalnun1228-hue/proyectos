import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Index from './componentes/index'
import './App.css'
import Login from '.'

function App() {
  return (
    <div className='App'>
      <header>
        <p>
          Cabecera principal
        </p>
      </header>
        <nav>
          <p>
            Menu principal
          </p>
        </nav>
        <main>
          <BrowserRouter>
    <Routes>
      <Route path='/' element={<Index/>}/>
      </Routes>
    </BrowserRouter>
        </main>
    <footer>
      <p>
        pie de pagina principal
      </p>

    </footer>
      </div>
  );
}

export default App;