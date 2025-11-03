import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Menu from './pages/Menu/Menu';
import Wheel from './pages/Wheel/Wheel';
import Hanoi from './pages/Hanoi/Hanoi';
import './App.css';

function WheelGame() {
  return <h2>🎡 Wheel Game – coming soon!</h2>;
}

function HanoiGame() {
  return <h2>🗼 Tower of Hanoi – coming soon!</h2>;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Menu/>}/>
        <Route path="/wheel" element={<Wheel/>}/>
        <Route path="/hanoi" element={<Hanoi/>}/>
      </Routes>
    </Router>
  )
}

export default App
