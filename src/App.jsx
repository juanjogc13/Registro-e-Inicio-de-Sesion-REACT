import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/login';
import Homepage from './pages/homepage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/homepage" element={<Homepage />} />
        {}
        <Route path="/" element={<Register />} /> 
      </Routes>
    </Router>
  );
}

export default App;