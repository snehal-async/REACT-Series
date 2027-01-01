import React, { useEffect, useState } from 'react'
import axios from 'axios'
import ProductList from '../Dashboard1/ProductList.jsx'

const Dashboard1 = ({setCartItems,setGetClickedProduct}) => {

    const [allProducts, setAllProducts] = useState([])

    let fetchData = async () => {
        let res = await axios.get('https://fakestoreapi.com/products');
        console.log(res);
        setAllProducts(res.data);
    }


    useEffect(() => {
      
    fetchData();
      
    }, [])
    

    let handleProductDelte = (product_id) => {
        let filterProduct = allProducts.filter((elem) => elem.id !== product_id)
        setAllProducts(filterProduct);
    }


  return (
    
    <div>
        <h1 className='text-fuchsia-700 text-4xl'>
            
            Product Data
        </h1>

        <div>
            {allProducts.map((elem) => {
                return <ProductList
                setGetClickedProduct={setGetClickedProduct}
                key={elem.id}
                setCartItems={setCartItems}
                handleProductDelte={handleProductDelte}
                product={elem}/>;
            })}
        </div>
    </div>



  )
}

export default Dashboard1