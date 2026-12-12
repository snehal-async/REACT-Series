import React from 'react'

const SignInpage = () => {
  return (
    <div className='w-[30%] border p-3 rounded-xl flex flex-col m-4 mt-15 gap-2 items-center ml-auto mr-auto'>
      <h2>Sign In</h2>
      
      <h3>Email:</h3>
      <textarea className='border-2 rounded-xl w-full h-10' placeholder='Enter your email'></textarea>
      <h3>Password:</h3>
      <textarea className='border-2 rounded-xl w-full h-10' placeholder='Enter your Password'></textarea>

        <button className='bg-red-800 text-white rounded-xl w-full h-10 hover:bg-blue-800'>Sign In</button>

    </div>
  )
}

export default SignInpage
