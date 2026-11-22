import React from 'react'
import About from './About';
import Contact from './Contact';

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
