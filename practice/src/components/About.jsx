import React from 'react'

const About = ({ setToggle }) => {
  return (
    <div>
        <h1 className="text-2xl font-bold">About Page</h1>
        <button
            onClick={() => setToggle(prev => !prev)}
         className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Go to Contact
        </button>
    </div>
  )
}

export default About