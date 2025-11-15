
import './App.css';
import { use, useEffect, useState } from 'react';

const RED = "red";
const GREEN = "green";
const YELLOW = "yellow";


function App() {
  
  const [currentLight, setCurrentLight] = useState(RED);

  const toggleCurrentLight = () => {
    if (currentLight === RED) { 
      setCurrentLight(GREEN);
      return;
    }
    if (currentLight === GREEN) {
      setCurrentLight(YELLOW);
      return;
    }
    if (currentLight === YELLOW)
     setCurrentLight(RED);
    return;
      
    
  }
  
 

  useEffect(() => {setTimeout(() => {toggleCurrentLight()}, 2000);}, [currentLight]);
 
 return <>
   <div className="App">
    <span>{currentLight}</span>
    <div className="semaforo">
      <div className={`luz ${currentLight === RED ? "roja" : ""}`}></div>
      <div className={`luz ${currentLight === YELLOW ? "amarilla" : ""}`}></div>
      <div className={`luz ${currentLight === GREEN ? "verde" : ""}`}></div>
    </div>
  </div>
 
 </>
}

export default App;
