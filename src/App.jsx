import './App.css';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Detail from './pages/Detail';
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/personaje/:id' element={<Detail />} />
    </Routes>
  );
}

export default App;
