import React, { useContext } from 'react'
import { myStore } from '../context/MyContext'

const About = () => {

    let data = useContext(myStore);
    console.log(data)

  return (
    <div>
        <h1>About</h1>
    </div>
  )
}

export default About