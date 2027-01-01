import React, { useState } from 'react'
import Dashboard1 from './components/Dashboard1/Dashboard1.jsx'
import Dashboard2 from './components/Dashboard2/Dashboard2.jsx'

const App = () => {

  const [toggle, setToggle] = useState(false)

  return (
    <div>
    {/* <div>App</div> */}

    {
      toggle ? 

      <div>
      <Dashboard1/>
    </div> 
    : 
     <div>
      <Dashboard2/>
    </div>

    }

    <button 
      onClick={()=>{
        setToggle((prev) => !prev)
      }}
    className=' text-3xl m-4 p-4 text-amber-950 text-blue-800 border-2 rounded '>
      Go to {toggle ? "Home" : "Users"}
      </button>

    
    </div>
    
  )
}

export default App