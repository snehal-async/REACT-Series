import React from 'react'

const ProductList = ({product}) => {
  return (
    <div>
      <h1>
        {product.title}
      </h1>
      <button>Delete</button>
    </div>
  )
}

export default ProductList