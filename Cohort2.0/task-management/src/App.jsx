import React, { useState } from 'react'

const App = () => {

  const [email,setEmail] = useState('');

  const [name,setName] = useState('');
  const [allUser,setallUser] = useState([]);

  const submitHandler = (e)=>{
    e.preventDefault();

    const users = [...JSON.parse(localStorage.getItem("Swarup"))];

    users.push({
      name:name,
      email:email
    });
    console.log(users);

    setallUser(users);

    localStorage.setItem("Swarup",JSON.stringify(users));

    setName('');
    setEmail('');

  }

  let data = JSON.parse(localStorage.getItem("Swarup"));
  console.log(data);


  
  return (
    <div className='flex flex-col justify-center gap-4 bg-blue-900 p-4 m-4'>

    <form
    onSubmit={(e) => {
      submitHandler(e)
    }
  }
    >

      <div className='bg-white rounded-2xl p-2 w-64 gap-4 flex-initial'>
      <input 
      required
      placeholder='Enter your name'
      type="text"
      value={name}
      onChange={(e) => {
        setName(e.target.value)
      }}
      />
    </div>

    <div className='bg-white rounded-2xl p-2 mt-4 w-64 flex-initial'>
      <input 
      required
      placeholder='Enter your Email'
      type="email"
      value={email}
      onChange={(e) => {
        setEmail(e.target.value)
      }}
      />
    </div>

    <button className='bg-blue-300 p-3 gap-4 m-4 rounded-xl border-2'>Submit</button>

    
    </form>

  {data.map(function(elem, index) {  
      return(
         <div key={index} className="bg-amber-200 p-3 m-2 rounded-xl">
          <h1> {elem.name} </h1>
          <h1> {elem.email} </h1>
          <button
          
          className='bg-blue-300 p-3 gap-4 m-4 rounded-xl border-2'>Update</button>
    
          <button
          
          className='bg-blue-300 p-3 gap-4 m-4 rounded-xl border-2'>Delete</button>
        </div>
      )
      
  })}


    </div>
  )
}

export default App