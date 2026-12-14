import React from 'react'
import About from './components/About'
import Contact from './components/Contact'

const App = () => {
  const [toggle, setToggle] = React.useState(false)
  return (
    <div>
      <h1>Hello World</h1>
      
      {toggle ? <About toggle={toggle} setToggle={setToggle} />
       : <Contact setToggle={setToggle} />}

    </div>
  )
}

export default App
