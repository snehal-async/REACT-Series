import React, { Activity } from 'react'
import About from './components/About'
import Contact from './components/Contact'

const App = () => {
  const [toggle, setToggle] = React.useState(false)
  return (
    <div>
      <h1>Hello World</h1>
      
   <Activity mode={toggle ? "visible" : "hidden"}>
    <About setToggle={setToggle} />
   </Activity>

   <Activity mode={toggle ? "hidden" : "visible"}>
    <Contact setToggle={setToggle} />
   </Activity>

    </div>
  )
}

export default App
