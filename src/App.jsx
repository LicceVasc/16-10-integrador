import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './Components/Nav/Nav.jsx';
import Trucks from './Components/botoes/foodTrucks/trucks.jsx';
import Culinaria from './Components/botoes/culinarias/culinaria.jsx';

import Header from './Components/Header/Header.jsx';
import Body from './Components/Body/Body.jsx';
import './App.css';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={
          <>
            <Nav />
            <Body />
          </>
        } />
        <Route path="/trucks" element={<Trucks />} />
        <Route path="/culinaria" element={<Culinaria />} />
      </Routes>
    </Router>
  );
}

export default App;