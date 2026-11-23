import React from 'react'
import Contact from '../components/Contact.jsx';

const About = ({fn}) => {
  return (
    <div>
        <h1>About</h1>
        <Contact fn={fn} />
    </div>
  )
}

export default About
