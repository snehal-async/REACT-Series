import React, {useState} from 'react'

const App = () => {

  // let [name, setName] = React.useState("");
  // let [email, setEmail] = React.useState("");
  // let [password, setPassword] = React.useState("");
  // let [mobile, setMobile] = React.useState("");

  let [formValues, setFormValues] = useState({
    name: "",
    email: "",
    password: "",
    mobile: ""
  })

  console.log(formValues)

  return (
    <div className="h-screen gap-5 flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1>Home</h1>

      <form
      onSubmit={(e)=>{
        e.preventDefault();
        console.log("After OnChange:->",formValues);
      }}
      
      className=" border w-[30%] gap-4 border-gray-600 bg-white p-6 rounded shadow-md w-full max-w-sm">

        <div className="mb-4 flex flex-col gap-2">
          <label className="block text-gray-700 text-sm font-bold mb-2" 
          htmlFor="name">
            Name:
            </label>
          <input 
          // onChange={(e)=> setName(e.target.value)}
          onChange={(e)=>{
            setFormValues({...formValues,
               name:e.target.value})
              }}

              // onChange= {(e) => {
              //   formValues.name = e.target.value;
              //   setFormValues({...formValues});
              // }}

          className="border border-gray-300 rounded py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500" 
          type="text" id="name" placeholder="John Doe" />
        </div>

        <div className="mb-4 flex flex-col gap-2">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
            Email:
            </label>
          <input 
          // onChange={(e)=> setEmail(e.target.value)}
          onChange={(e)=>{setFormValues({...formValues, email:e.target.value})}}    
          className="border border-gray-300 rounded py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500" 
          type="email" id="email" placeholder="john.doe@example.com" />
        </div>

        <div className="mb-4 flex flex-col gap-2">
          <label className="block text-gray-700 text-sm font-bold mb-2" 
          htmlFor="password">
            Password:
            </label>
          <input 
          // onChange={(e)=> setPassword(e.target.value)}
          onChange={(e)=>{setFormValues({...formValues, password:e.target.value})}}
          className="border border-gray-300 rounded py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500" 
          type="password" id="password" placeholder="••••••••" />
        </div>

        <div className="mb-4 flex flex-col gap-2">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="mobile">
            Mobile:
            </label>
          <input 
          // onChange={(e)=> setMobile(e.target.value)}
          onChange={(e)=>{setFormValues({...formValues, mobile:e.target.value})}} 
          className="border border-gray-300 rounded py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500" 
          type="text" id="mobile" placeholder="123-456-7890" />
        </div>

        <button className="bg-blue-500 cursor-pointer hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="submit">Submit</button>
      </form>
    </div>
  )
}

export default App
