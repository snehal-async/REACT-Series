import React from 'react'
const Regform = ({ setIsSignIn }) => {
  return (
    <div className='w-[30%] border p-3 rounded-xl flex flex-col m-4 mt-15 gap-2 items-center ml-auto mr-auto'>
      <h2>Registration Form</h2>
      <h3>Name:</h3>
      <textarea className='border-2 rounded-xl w-full h-10' placeholder='Enter your name'></textarea>
      <h3>Email:</h3>
      <textarea className='border-2 rounded-xl w-full h-10' placeholder='Enter your email'></textarea>
      <h3>Password:</h3>
      <textarea className='border-2 rounded-xl w-full h-10' placeholder='Enter your Password'></textarea>
      <h3>Contact:</h3>
      <textarea className='border-2 rounded-xl w-full h-10' placeholder='Enter your contact number'></textarea>

        <button className='bg-red-800 text-white rounded-xl w-full h-10 hover:bg-blue-800'>
        Sign up
      </button>

      <p>Already have an account?</p>

      <button
  type="button"
  onClick={() => {
    console.log("Sign In button clicked");
    setIsSignIn(true);
  }}
  className="text-blue-700 font-bold"
>
  Sign In
</button>

    </div>
  )
}
export default Regform