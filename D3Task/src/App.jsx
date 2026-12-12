import React, { useState } from 'react'
import RegForm from "../src/components/Regform.jsx"
import SignInpage from './components/SignInpage.jsx'

const App = () => {

  const [isSignIn,setIsSignIn]=useState(false);

  return (
    <div>
      
      {isSignIn ? (<SignInpage />) : (<RegForm /> ) }
      
    </div>
  )
}

export default App