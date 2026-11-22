import React from 'react'

const Contact = ({fn}) => {
  let greet = "Good Morning";
  fn(greet);
  return (
    <div>
      <h1>Contact</h1>
    </div>
  )
}

export default Contact
