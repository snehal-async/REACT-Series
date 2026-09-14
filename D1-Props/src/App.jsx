import React from 'react'
import About from './About'
import Contact from './Contact'

const App = () => {
  return (
    <div>
      {About()}
      <Contact width="200" />
    </div>
  )
}

export default App
