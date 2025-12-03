import React, { useState } from 'react'
import { FaCartArrowDown } from "react-icons/fa";
import { useSelector } from 'react-redux';
import ShoppingCart from './ShoppingCart';


function CartIcon() {
    const [isCartOpen, setIsCartOpen] = useState(false)
    const cartItems = useSelector((state) => state.cart.cartItems);
    const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    console.log("cart items in cart icon", cartItems)
  return (
    <>
     <div className="text-black flex items-center space-x-1" onClick={()=> setIsCartOpen(!isCartOpen)}>
            <FaCartArrowDown className="text-black" /><sup> <span className="text-[15 px] bg-green-500 text-white p-1 rounded-[50%]">{totalQuantity}</span></sup>
          </div>

        {isCartOpen && (
        <div className="absolute top-20 right-4 w-80  rounded-lg shadow-xl z-50">
          <ShoppingCart />
        </div>
      )}


    {/* {isCartOpen && (<ShoppingCart/>)} */}
    </>
  )
}

export default CartIcon
