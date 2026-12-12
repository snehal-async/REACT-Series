
import React from 'react'

const SignInpage = ({ setIsSignIn }) => {
  return (
    <div className='w-[30%] border p-3 rounded-xl flex flex-col m-4 mt-15 gap-2 items-center ml-auto mr-auto'>

      <h2>Sign In</h2>

      <input
        type="email"
        className='border-2 rounded-xl w-full h-10'
        placeholder='Enter your email'
      />

      <input
        type="password"
        className='border-2 rounded-xl w-full h-10'
        placeholder='Enter your password'
      />

      <button className='bg-blue-800 text-white rounded-xl w-full h-10'>
        Sign In
      </button>

      <p>Don't have an account?</p>

      <button
  type="button"
  onClick={() => setIsSignIn(false)}
  className="text-red-700 font-bold"
>
  Sign Up
</button>

    </div>
  )
}

export default SignInpage
