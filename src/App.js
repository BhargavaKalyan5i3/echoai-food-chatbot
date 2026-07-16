import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Signup from './components/signup';
import Homepage from './components/homepage';
function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/signup" element={<Signup/>} />
          <Route path="/home" element={<Homepage/>} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
