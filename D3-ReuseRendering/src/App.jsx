// import React, { useState } from 'react'

// const App = () => {
//   let [count, setCount] = useState(0);
  
//   const [obj, setObj] = useState({
//     name: "John",
//     age: 30,
//     skills:"Smart",
//   });

//   let [arr, setArr] = useState(["Rahul","Bhavya","Sneha","Sachin","Rohit"]);
//   console.log(arr)

//   return (
//     <div className="text-center">
//       <h1>Welcome {count}</h1>
//       <h1>Name is- {obj.name}</h1>
//       <h2>Age is- {obj.age}</h2>


//       <button className='text-xl text-blue-800 border-2 rounded-2xl p-2 m-4 hover:bg-red-900 hover:text-amber-50'
//        onClick={()=>{
//         setCount(5);
//       }}>Increment</button>


//       <button className='text-xl text-red-800 border-2 rounded-2xl p-2 m-4 hover:bg-blue-900 hover:text-amber-50'
      
//       onClick={()=>{
//         setObj({...obj, name:"Rohit", age:70, cat:70});
//       }}
//       >Change name and age</button>

//       <button className='text-xl text-blue-800 border-2 rounded-2xl p-2 m-4 hover:bg-red-900 hover:text-amber-50'
//        onClick={()=>{
//         arr[2] = "Preeti";
//         setArr([...arr]);
//       }}>Change Array Name</button>

//     </div>
//   )
// }

// export default App


import React from 'react'
import ProductCard from '../src/components/ProductCard.jsx'

const App = () => {
  return (
    <div className='h-screen flex flex-col items-center p-4 gap-4'>
      <h1>Our Products</h1>

      <div className='h-[90%] w-full flex flex-wrap gap-4 justify-center'>
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />0
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        
      </div>
      
    </div>
  );
};

export default App
