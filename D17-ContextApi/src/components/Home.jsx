import React, { createContext, useContext } from 'react'
import { myStore } from '../context/MyContext'

const Home = () => {

    let data = useContext(myStore);
    console.log(data);
    

  return (
    <div>
        <h1>Home</h1>
    </div>
  )
}

export default Home