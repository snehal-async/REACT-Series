import React, {useState} from 'react'

const Optimized = () => {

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

  let [arr, setArr] = useState([]);
  console.log("arr:", arr);

  let handleChange = (e) => {
    let {name, value} = e.target;
    setFormValues({...formValues, [name]: value });
  };


  let handleSubmit = (e) => {
        e.preventDefault();
        console.log("After OnChange:->",formValues);

        setArr([...arr, formValues]);
       

        setFormValues({
          name: "",
          email: "",
          password: "",
          mobile: ""
        });
      };


  return (
    <div className="h-screen gap-5 flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1>Home</h1>

      <form
      onSubmit={handleSubmit}
      
      className=" border w-[30%] gap-4 border-gray-600 bg-white p-6 rounded shadow-md w-full max-w-sm">

        <div className="mb-4 flex flex-col gap-2">
          <label className="block text-gray-700 text-sm font-bold mb-2" 
          htmlFor="name">
            Name:
            </label>
          <input 
          value = {formValues.name}
          name="name"
          // onChange={(e)=> setName(e.target.value)}
          onChange={handleChange}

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
          value = {formValues.email}
          name="email"
          // onChange={(e)=> setEmail(e.target.value)}
          onChange={handleChange}   
          className="border border-gray-300 rounded py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500" 
          type="email" id="email" placeholder="john.doe@example.com" />
        </div>

        <div className="mb-4 flex flex-col gap-2">
          <label className="block text-gray-700 text-sm font-bold mb-2" 
          htmlFor="password">
            Password:
            </label>
          <input 
          value = {formValues.password}
          name="password"
          // onChange={(e)=> setPassword(e.target.value)}
          onChange={handleChange}
          className="border border-gray-300 rounded py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500" 
          type="password" id="password" placeholder="••••••••" />
        </div>

        <div className="mb-4 flex flex-col gap-2">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="mobile">
            Mobile:
            </label>
          <input 
          value = {formValues.mobile}
          name="mobile"
          // onChange={(e)=> setMobile(e.target.value)}
          onChange={handleChange} 
          className="border border-gray-300 rounded py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500" 
          type="text" id="mobile" placeholder="123-456-7890" />
        </div>

        <button className="bg-blue-500 cursor-pointer hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="submit">Submit</button>
      </form>

      <div className="border w-[30%] border-gray-600 bg-white p-6 rounded shadow-md w-full max-w-sm">
        <h2 className="text-lg font-bold mb-4">Submitted Data:</h2>
        {arr.map((item, index) => (
          <div key={index} className="mb-4">
            <p><strong>Name:</strong> {item.name}</p>
            <p><strong>Email:</strong> {item.email}</p>
            <p><strong>Password:</strong> {item.password}</p>
            <p><strong>Mobile:</strong> {item.mobile}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Optimized
