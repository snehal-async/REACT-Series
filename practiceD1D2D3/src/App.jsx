import React from 'react'
import About from './components/about.jsx'
import Contact from './components/contact.jsx'

const App = ({hello}) => {
  let greet = "good morning !";  
  console.log(greet);
  return (
    <div>
      <h1 className='text-3xl font-bold underline'>Home</h1>
      <About data="hello" />
      <Contact data="hello"/>

    </div>
  )
}

export default App
