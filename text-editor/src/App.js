import './App.css';
import React, { useState,useEffect } from 'react';
import Navbar from './components/Navbar';
import Form from './components/Form';
import About from './components/About';
import Alert from './components/Alert';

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
    <>
    <Navbar title_0="TextEditor" title_1="Home" title_2="About Us" title_3="Help" mode={theme} toggleTheme={toggleTheme}/>
    <Alert alert = {alert}/>
    <div className="container">
    <Form showAlert={showAlert} label = "Input Text Here" placeholder = "Write here."/>
    </div>
    <About/>
    </>
  );
}

export default App;
