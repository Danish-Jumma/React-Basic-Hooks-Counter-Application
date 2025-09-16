import { use, useState } from 'react'
import './App.css'

function App() {
  // counter value
  let [counterVal, setCounterVal] =  useState(0);
  let [nameIndex, setNameIndex] = useState(0);
  let names = ['Danish','Jadesh', 'Ali'];

  const changeName = ()=>{
      setNameIndex((nameIndex+1)% names.length)
  }

  // Add Value
  let addValue = () => {
    setCounterVal(counterVal +1);
  }

  // Add Value
  let decreaseValue = () => {
    if(counterVal > 0){
      setCounterVal(counterVal - 1);
    }
  }

  
  

  return (
    <>
    {/* heading */}
    <h1>Hi! My name is {names[nameIndex]}</h1>
   <h1>React Counter Application</h1>

   {/* counter value heading*/}
   <h2> Counter value : {counterVal}</h2>

   {/* add value */}
   <button onClick={addValue}>Increase Value</button>
   <button onClick={changeName}> Change Name</button>

   {/* add value */}
   <button onClick={decreaseValue}>Decrease Value</button>
    </>
  )
}

export default App
