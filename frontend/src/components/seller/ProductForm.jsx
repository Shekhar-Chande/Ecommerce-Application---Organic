import React from 'react'
import { IoMdCart } from "react-icons/io";
import { FaSellsy } from "react-icons/fa";
import { MdSell } from "react-icons/md";

function ProductForm() {
  return (
    <>
    
     <div className="flex justify-evenly items-center gap-10 mt-[100px]">
        <div className="flex flex-col items-center shadow-[0px_7px_29px_0px_rgba(100,100,111,0.2)] p-8 gap-3">
          <div className="flex items-center gap-4">
            <IoMdCart className="text-indigo-600 text-3xl" />
            <span className="text-2xl">Total Orders</span>
          </div>
          <div className="flex items-center justify-between text-3xl">
            <span>8</span>
          </div>
        </div>

        <div className="flex flex-col items-center shadow-[0px_7px_29px_0px_rgba(100,100,111,0.2)] p-8 gap-3">
          <div className="flex items-center gap-4">
            <FaSellsy className="text-indigo-600 text-3xl" />
            <span className="text-2xl">Total Sell</span>
          </div>
          <div>
            <span className="flex items-center justify-between text-3xl">
              40K
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center shadow-[0px_7px_29px_0px_rgba(100,100,111,0.2)] p-8 gap-3">
          <div className="flex items-center gap-4">
            <MdSell className="text-indigo-600 text-3xl" />
            <span className="text-2xl">Total Products</span>
          </div>
          <div>
            <span className="flex items-center justify-between text-3xl">
              6 
            </span>
          </div>
        </div>
      </div>
    
    </>
  )
}

export default ProductForm
