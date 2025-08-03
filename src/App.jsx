import { useState,useRef,useEffect } from 'react'
import './App.css'

function App() {


 useEffect(()=>{
  console.log("mai chal rha hu")
 })
 
const[time,settime]=useState(0)
let timeref=useRef(null)
const startwatch=()=>{
timeref.current=setInterval(()=>{
 settime(time=>time+1)
},1000)}
const stopwatch=()=>{
clearInterval(timeref.current)

}
const resetwatch=()=>{
settime(0)
}

  return (
    <>
    <div >
         <h1>Stopwatch</h1>
         
        <h1>{time}</h1>
     <button onClick={startwatch}>start</button>
     <button onClick={stopwatch}>stop</button>
     <button onClick={resetwatch}>reset</button>
            
        </div>
    </>
  )
}

export default App
