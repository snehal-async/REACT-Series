import React from 'react'
import About from './components/About';
import Contact from './components/Contact';

const App = () => {
  let getDataFromChild = (data) => {
    console.log(data);
  }
  return (
    <div>
      <h1>App</h1>
      <About fn={getDataFromChild} />
    </div>
  )
}

export default App
