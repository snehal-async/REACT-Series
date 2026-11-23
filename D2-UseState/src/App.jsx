import React, { useState } from 'react'

const App = () => {

 console.log("app rendering")
  let [count, setCount] = useState(0);
  console.log(count)
 

  return (
    <div className=' h-screen flex flex-col justify-center items-center bg-blue-300
     text-red-900 text-3xl
     font-bold italic p-4 m-4 rounded-lg'>
      <h1>Count is {count}</h1>
      <button onClick={() => {
        setCount(count + 1)
      }}
       className='bg-blue-500 hover:bg-blue-900 text-white 
      font-bold p-1 px-4 rounded'>Increment Count</button>
    </div>
  )
}
export default App
