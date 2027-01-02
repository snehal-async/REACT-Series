import React from 'react'
import About from './About'
import Home from './Home'
import {ContextProvider} from '../context/MyContext'

const Context = () => {
  return (
    <div>
        <h1>Context</h1>

        <ContextProvider >
            <About/>
            <Home/>
        </ContextProvider>
        
    </div>
  )
}

export default Context