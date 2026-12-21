import React, { useEffect } from 'react'

const About = () => {

   useEffect(() => {
      let timer = setInterval(()=>{
        console.log("Hello");
    },1000);
   
     return () => {
       console.log("Bye Bye...");
       clearInterval(timer);
     }
   }, [])
   

  return (
    <div>
      <h1>About</h1>
    </div>
  )
}

export default About
