import React from 'react'
import About from './About'
import Contact from './Contact'

const App = () => {

  let fn = () => {
    console.log("Hello from App")
  }

  return (
    <div>
      <About />
      <Contact 
        width="200" 
        data="some data" 
        figure="square" 
        chacha={fn} />
    </div>
  )
}

export default App
