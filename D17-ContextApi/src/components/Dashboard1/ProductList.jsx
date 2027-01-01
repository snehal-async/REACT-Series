import React from 'react'

const ProductList = ({product,setGetClickedProduct, handleProductDelte,setCartItems}) => {



  return (
    
    <div>
      <h1>
        {product.title}
      </h1>
      <button 
        onClick={()=> handleProductDelte(product.id)}
        className='border-2 rounded m-4 p-2 text-xl text-blue-950 bg-red-500 '>
        Delete
      </button>

        <button
        onClick={() => setCartItems(prev => [...prev, product])}
        className='text-red-800 bg-blue-500 m-4 p-2 border-2 rounded text-xl'
      >
        Add to Cart
      </button>

      <button onClick={() => setGetClickedProduct(product)}>Send to user</button>
    </div>
  )
}

export default ProductList