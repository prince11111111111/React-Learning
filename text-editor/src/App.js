import './App.css';
import { useState,useEffect } from 'react';
import Navbar from './components/Navbar';
import Form from './components/Form';
import About from './components/About';
import Alert from './components/Alert';
import Help from './components/Help';
import { BrowserRouter, Route, Routes } from "react-router";

function App() {
  const [theme,setTheme] = useState("dark");
  const [alert,setAlert] = useState(null);

  const showAlert = (message,type) =>{
    setAlert({
      message : message,
      type : type
    })
    setTimeout(() => {
      setAlert(null)
    }, 3000);
  }
  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
    showAlert("Theme changed to "+(theme==='light'? "dark": "light")+".","success");
  };
  return (
    <BrowserRouter>
    
    <Navbar title_0="TextEditor" title_1="Home" title_2="About Us" title_3="Help" mode={theme} toggleTheme={toggleTheme}/>
    <Alert alert = {alert}/>
    <div className="container">
      <Routes>
        <Route exact path="/" element={<Form showAlert={showAlert} label = "Input Text Here" placeholder = "Write here."/>} />
        <Route exact path="/home" element={<Form showAlert={showAlert} label = "Input Text Here" placeholder = "Write here."/>} />
        <Route exact path="/about" element={<About/>} />
        <Route exact path="/help" element={<Help/>} />
      </Routes>
    </div>
    </BrowserRouter>
  );
}

export default App;
