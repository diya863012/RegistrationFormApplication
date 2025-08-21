import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './compontents/Register';
import Login from './compontents/Login';
import Home from './compontents/Home';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;
