
import { useState, useRef } from 'react'
import './App.css'

function App() {
const [time, setTime] = useState(0);
let timeRef = useRef(null);
function handleStart(){
  if (timeRef.current === null){
    timeRef.current = setInterval(() => {
    setTime(time => time + 1);
  }, 1000);
  }
}

function handleStop(){
  clearInterval(timeRef.current);
  timeRef.current = null;
}

function handleReset(){
  handleStop();
  setTime(0);
}
  return (
    <div className='container'>
      <h1>Stopwatch: {time} seconds</h1> <br />
      <button id="start" onClick={handleStart}>Start</button> 
      <button id="stop" onClick={handleStop}>Stop</button> 
      <button id="reset" onClick={handleReset}>Reset</button> 
    </div>
    
  )
}

export default App
