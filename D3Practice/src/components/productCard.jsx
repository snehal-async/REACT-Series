import React from 'react'

const ProductCard = ({ product, deleteProduct }) => {
  return (
    <div>
        <div className='w-[20%] border p-3 rounded-xl flex flex-col m-2 gap-2 items-center'>
            <img className='object-cover h-full w-full rounded-xl' 
            src={product.image} />
            <h2 className='text-lg font-semibold'>{product.title}</h2>
            <h2 className='text-md text-gray-600'>{product.category}</h2>
            <h2 className='text-xl font-bold text-green-900'>$ {product.price.toFixed(2)}</h2>
            <button
                onClick={() => deleteProduct(product.id)}
             className='text-xl text-blue-800 border-2 rounded-xl px-4 py-2 m-4 hover:bg-red-900 hover:text-amber-50'>
                Remove</button>
            </div>     
    </div>
  )
}

export default ProductCard