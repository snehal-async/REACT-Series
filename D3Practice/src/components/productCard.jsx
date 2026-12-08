import React from 'react'

const productCard = () => {
  return (
    <div>
        <div className='w-[25%] border p-3 rounded-xl flex flex-col m-2'>
            <img className='object-cover h-full w-full rounded-xl' 
            src="https://mamp.one/wp-content/uploads/2024/09/image-resources2.jpg" />
            <h2>Billa</h2>
            <h2>Animal</h2>
            <h2>$19.99</h2>
            <button className='text-xl text-blue-800 border-2 rounded-xl px-4 py-2 m-4 hover:bg-red-900 hover:text-amber-50'>
                Remove</button>
            </div>     
    </div>
  )
}

export default productCard