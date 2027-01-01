import React, { useState } from 'react'
import Dashboard1 from './components/Dashboard1/Dashboard1.jsx'
import Dashboard2 from './components/Dashboard2/Dashboard2.jsx'
import Cart from './components/Dashboard1/Cart.jsx'

const App = () => {

  const [toggle, setToggle] = useState(false)
  const [showCart, setShowCart] = useState(false)
  const [cartItems, setCartItems] = useState([])
  const [getClickedProduct, setGetClickedProduct] = useState(null)


  console.log(cartItems);
  

  return (
    <div>
    {/* <div>App</div> */}

    {
      toggle ? 

      <div>
      <Dashboard1
        setGetClickedProduct={setGetClickedProduct}
        setCartItems={setCartItems}/>
    </div> 
    : 
     <div>
      <Dashboard2/>
    </div>

    }

    {/* <div className=' bg-green-500 text-5xl absolute top-0 h-[100%] w-[100%] '>
      <Cart/>
    </div> */}

    {
      showCart &&  <div className=' bg-green-500 text-5xl absolute top-0 h-[100%] w-[100%] '>
      <Cart
        cartItems={cartItems}
        setShowCart={setShowCart}/>
    </div>
    }
    


    <button 
      onClick={()=>{
        setToggle((prev) => !prev)
      }}
    className=' text-3xl m-4 p-4 text-amber-950 text-blue-800 border-2 rounded '>
      Go to {toggle ? "Users" : "Home"}
      </button>

      <button
        onClick={() => setShowCart(true)}
        className='border-4 text-2xl m-4 p-2 rounded bg-amber-200 text-amber-950'>Show Cart</button>

    
    </div>
    
  )
}

export default App