import axios from 'axios'
import React, { useState } from 'react'
import { useEffect } from 'react';

const UserList = ({user,handleUserDelte}) => {

  
  return (

    <div>
      <h1>{user.name.firstname}</h1>

      <button
        onClick={()=> handleUserDelte(user.id)}
        className='border-2 rounded m-4 p-2 text-xl text-blue-950 bg-red-500 '>
        Delete
      </button>
        
    </div>
    
  )
}

export default UserList