import React, { useState } from 'react'
import RegForm from './components/Regform.jsx'
import SignInpage from './components/SignInpage.jsx'

const App = () => {

  const [isSignIn, setIsSignIn] = useState(false);

  console.log("Current state:", isSignIn);

  return (
    <div>
      {isSignIn ? (
        <SignInpage setIsSignIn={setIsSignIn} />
      ) : (
        <RegForm setIsSignIn={setIsSignIn} />
      )}
    </div>
  )
}

export default App