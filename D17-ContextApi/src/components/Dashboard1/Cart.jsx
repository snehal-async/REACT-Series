import React from 'react'

const Cart = ({setShowCart,cartItems}) => {
  return (
    <div>
      <h1>Cart Screen</h1>
      <button className='border-4 text-2xl bg-blue-400  m-4 p-2 rounded-2xl hover:text-amber-50 hover:bg-red-500' 
        onClick={()=>setShowCart(false)}>
        Close</button>

        <div>
          {cartItems.map(elem => <h1 key={elem.id}>{elem.title}</h1>)}
        </div>
    </div>
  )
}

export default Cart