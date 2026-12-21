import React, { useEffect, useRef, useState } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import axios from 'axios';

const App = () => {

  const [toggle, setToggle] = useState(false)
  const [count, setCount] = useState(0)
  const [users, setUsers] = useState([])
  
  // let divRef = useRef({});
  // console.log(divRef);

  //API CALL

  // let fetchData = async () => {
  //   let res=await axios.get('https://dummyjson.com/users');
  //   console.log(res.data.users);
  //   setUsers(res.data.users);
  // } 

  // useEffect(() => {
  //   fetchData();
  // }, [])
  

  // fetchData();

  // let res=fetch("https://dummyjson.com/users");
  // res.then((val)=>val.json())
  // .then(val => console.log(val))
  
  // useEffect(() => {
  //   divRef.current.style.backgroundColor = "red";
  //   divRef.current.style.transform="translateX(40px)";
  
  // }, []);
  

  // useEffect(() => {
  //     console.log("Sinnu....");
  // }, [count])
  

  useEffect(() => {
    (async () => {
    let res=await axios.get('https://dummyjson.com/users');
    console.log(res.data.users);
    setUsers(res.data.users);
  })();
  }, [])

  //IIFY :- Immediately invoked function call
  


  return (
    <div>
      <h1>App</h1>
      {toggle ? <Contact/> : <About/>}

      <button onClick={()=>{
        setToggle ((prev) => !prev)
      }}>Change</button>

      <button onClick={()=>{
        setCount( count +1 )
        }}>Increment</button>


        <div>
          {
            users.map(elem => <h1 key={elem.id}>{elem.firstName}</h1>)
          }
        </div>

    </div>
  )
}

export default App
