// import React from 'react'

// const App = () => {
//   const [num, setNum] = React.useState(0)

//   const btnClick = () => {
//     console.log(num);
//     setNum(num + 1)
//   }

//   return (
//     <div>

//       <h1>{num}</h1>
//       <button onClick={btnClick}>Increment</button>

//     </div>
//   )
// }

// export default App


// import React from 'react'

// function App() {
//   let[marks,setMarks] = React.useState([10,20,30,40,50]);
  
//   const graceStudents = () => {
//     const newMarks=marks.map(function(elem){
//       return elem + 5;
//     })
//     setMarks(newMarks);   
//   };


//   return (
//     <div>
      
//       {marks.map(function(elem,index){
//         return <h1 key={index} > Student{index+1} = {elem} 
//         ({elem>35 ? "Pass" : "Fail"})
        
//         </h1>
//       })}

//       <button onClick={graceStudents}>Grace Marks</button>

//     </div>
//   )
// }

// export default App


import React, { useState } from 'react'
import Washroom from './components/Washroom'

const App = () => {

  const [gender, setGender] = useState('Male')

  function changeGender() {
    if (gender == 'Male') {
      setGender('Female')
    } else if (gender == 'Female') {
      setGender('Other')
    }else {
      setGender('Male')
    }
  }

  return (
    <div className='parent'>
      <h1>Your gender is ~ {gender}</h1>
      <button onClick={changeGender}>Change Gender</button>

      <Washroom user={gender} />
    </div>
  )
}

export default App