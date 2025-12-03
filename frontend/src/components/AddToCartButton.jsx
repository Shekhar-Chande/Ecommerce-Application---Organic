import React from "react";
import { useNavigate } from "react-router-dom";
import { addToCart } from "../features/cartSlice";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { toast } from 'react-toastify';

function AddToCartButton({ products }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleCart = () => {
    if (!localStorage.getItem("token")) {
      return navigate("/signin");
    }

    try {
      dispatch(addToCart(products));
      toast.success("Product added to cart");
    } catch (error) {
      console.log("Error while storing data in store", error);
    }

    
  };

  return (
    <>
      <button
        className="bg-green-700 text-white p-1 rounded-[5px] cursor-pointer"
        onClick={handleCart}
      >
        Add to Cart
      </button>
    </>
  );
}

export default AddToCartButton;
