import React, { useEffect, useState } from 'react'
import About from './components/About'
import Contact from './components/Contact'

const App = () => {

  const [toggle, setToggle] = useState(false)
  const [count, setCount] = useState(0)
  console.log("app rendering...!");
  
  useEffect(() => {
      console.log("Sinnu....");
  }, [count])
  
  return (
    <div>
      <h1>App</h1>
      {toggle ? <Contact/> : <About/>}

      <button onClick={()=>{
        setToggle ((prev) => !prev)
      }}>Change</button>

      <button onClick={()=>{
        setCount( count +1 )
        }}>Increment</button>

    </div>
  )
}

export default App
