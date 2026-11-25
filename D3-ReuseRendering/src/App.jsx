import React, { useState } from 'react'

const App = () => {
  let [count, setCount] = useState(0);
  console.log(count);
  return (
    <div className="text-center text-amber-600 text-7xlcl">
      <h1>Welcome {count}</h1>
    </div>
  )
}

export default App
