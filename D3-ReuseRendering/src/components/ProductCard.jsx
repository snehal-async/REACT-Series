import React from 'react'

const App = () => {
  return (
    <div className='w-[15%] h-[40%] border'>
      <div className='w-full h-[70%]'>
        <img
        className='object-cover w-full'
         src="https://plus.unsplash.com/premium_photo-1794666527661-9ae12e671039?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        alt="" />
      </div>
      <div>
        <p>name</p>
        <p>Price</p>
        <p>Category</p>
      </div>
      <button className='text-xl text-blue-800 border-2 rounded-2xl p-2 m-4 hover:bg-red-900 hover:text-amber-50'>
        Remove</button>
    </div>
  )
}

export default App