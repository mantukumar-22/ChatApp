
import { Routes, Route } from 'react-router';
import './App.css'
import Home from './Components/Home';
import Signup from './Components/Signup';
import Login from './Components/Login';

function App() {

  return (
    <Routes className="p-4 h-screen flex items-center">
      <Route path="/" element={<Home/>}/>
      <Route path="/SignUp" element={<Signup/>}/>
      <Route path="/Login" element={<Login/>}/>
    </Routes>
  )
}

export default App
