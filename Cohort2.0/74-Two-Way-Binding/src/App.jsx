import React, { useState } from 'react'
const App = () => {

    const [name, setName] = useState("");

  const [allUsers,setAllusers] = useState(["Snehal"]);

  
      const SubmitHandler = (e) => {
      e.preventDefault();
      
      const oldUsers = [...allUsers];

      oldUsers.push(name);
      console.log(oldUsers);

      setAllusers(oldUsers);

      setName('')

    } 


  return (
    <div className='flex flex-col items-center justify-center h-screen'>
      <form 
      onSubmit={(e) => {
        SubmitHandler(e)
        
      }}
      >

        <input
        className='p-4 border-2 border-gray-300 rounded-md'
         placeholder="Enter your name"
         required
         value={name}
          onChange={(e) => {
            setName(e.target.value)
          }}
         />


         <button className='bg-blue-500 text-white p-2 rounded-md ml-2' 
         type="submit">Submit</button>
      </form>

          {allUsers.map(function (elem,index) {
            return <h1 key={index}>{elem}</h1>
          })}

    </div>
  )
}

export default App
