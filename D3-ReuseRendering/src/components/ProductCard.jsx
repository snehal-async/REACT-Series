import React from 'react'

const ProductCard = ({ product, deleteProduct }) => {
  console.log("Product rendering...")
  return (
    <div className='w-[15%] border p-4 rounded-xl flex flex-col gap-6'>
      <div className='w-full h-[50%]'>
        <img
        className='object-cover h-full w-[70%] rounded-xl'
         src={product.image}
        alt="" />
      </div>
      <div className='text-sm'>
        <p>{product.title}</p>
        <p className='font-bold text-green-700 text-2xl'>$ {product.price.toFixed(2)}</p>
        <p>{product.category}</p>
      </div>

      <button
        onClick={() => deleteProduct(product.id)}
      className='text-xl text-blue-800 border-2 rounded-xl px-4 py-2 m-4 hover:bg-red-900 hover:text-amber-50'>
        Remove</button>
    
    </div>
  )
}

export default ProductCard