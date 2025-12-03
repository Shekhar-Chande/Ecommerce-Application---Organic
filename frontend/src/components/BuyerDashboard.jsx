import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CartIcon from "./CartIcon";
import Logo from "../assets/logo.png";
import Hero from "../assets/hero.png";
import { MdLocalShipping } from "react-icons/md";
import { GrCertificate } from "react-icons/gr";
import { MdOutlineSavings } from "react-icons/md";
import { ImLoop2 } from "react-icons/im";
import Leaf from "../assets/leaf.png";
import Coffee from "../assets/coffee.jpg";
import Orange from "../assets/orage.jpg";
import Sant from "../assets/sanitizer.jpg";
import Cookies from "../assets/cookies.jpg";
import { FaRegCopyright } from "react-icons/fa6";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function BuyerDashboard() {
  const navigate = useNavigate();
  const userName = useSelector((state) => state.auth.userFirstName);
  const userRole = useSelector((state) => state.auth.userRole);

  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/fetchProduct");
        const data = await response.json();
        setProducts(data.data.fetchedProduct);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProducts();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const handleClick = () => {
    navigate("/");
  };

  const handleView = () => {
    navigate("/products");
  };

  return (
    <>
      <div className="flex justify-between items-center text-white p-4 ml-5 mr-5 cursor-pointer">
        <div>
          <img
            src={Logo}
            alt="Logo"
            className="w-30 h-20"
            onClick={handleClick}
          />
        </div>

        <div className="flex items-center gap-6">
          <div className="flex flex-col text-right">
            <span className="text-[20px] text-black">
              Welcome,{" "}
              <span className="text-gray-600 uppercase">{userName}</span>
            </span>
            <span className="text-gray-400 uppercase">({userRole})</span>
          </div>

          <CartIcon />

          <button
            className="bg-red-500 px-4 py-2 rounded-xl text-white cursor-pointer"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden bg-white">
        <div className="pt-16 pb-80 sm:pt-24 sm:pb-40 lg:pt-40 lg:pb-48">
          <div className="relative mx-auto max-w-7xl px-4 sm:static sm:px-6 lg:px-8">
            <div className="sm:max-w-lg">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                Join The Organic Movement!
              </h1>
              <p className="mt-4 text-xl text-gray-500">
                Nourish your body, respect the earth.
              </p>
              <button className="bg-green-600 text-white p-3 mt-4 rounded-md text-base font-bold cursor-pointer hover:bg-green-800" onClick={handleView}>
                Shop Here
              </button>
            </div>
            <div>
              <div className="mt-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none lg:absolute lg:inset-y-0 lg:mx-auto lg:w-full lg:max-w-7xl"
                >
                  <div className="absolute transform sm:top-0 sm:left-1/2 sm:translate-x-8 lg:top-1/2 lg:left-1/2 lg:translate-x-8 lg:-translate-y-1/2">
                    <div className="flex items-center space-x-6 lg:space-x-8">
                      <div className="h-150 w-150 overflow-hidden rounded-lg">
                        <img src={Hero} alt="Organic Foods Hero" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black h-[200px] flex  justify-center items-center">
        <div className="flex gap-8 flex-wrap">
          <div className="bg-neutral-800 p-8 flex flex-col items-center justify-center">
            <div className="flex items-center space-x-2">
              <MdLocalShipping className="text-green-800 text-4xl" />
              <span className="text-white text-2xl font-bold">
                Free Shipping
              </span>
            </div>
            <span className="text-white">Above Rs500 Only</span>
          </div>

          <div className="bg-neutral-800 p-8 flex flex-col items-center justify-center">
            <div className="flex items-center space-x-2">
              <GrCertificate className="text-green-800 text-4xl " />
              <span className="text-white text-2xl font-bold">
                Certified Organic
              </span>
            </div>
            <span className="text-white">100% Gurantee</span>
          </div>

          <div className="bg-neutral-800 p-8 flex flex-col items-center justify-center">
            <div className="flex items-center space-x-2">
              <MdOutlineSavings className="text-green-800 text-4xl" />
              <span className="text-white text-2xl font-bold">
                Huge Savings
              </span>
            </div>
            <span className="text-white">At Lowest Price</span>
          </div>
          <div className="bg-neutral-800 p-8 flex flex-col items-center justify-center">
            <div className="flex items-center space-x-2">
              <ImLoop2 className="text-green-800 text-4xl" />
              <span className="text-white text-2xl font-bold">
                Easy Returns
              </span>
            </div>
            <span className="text-white">No Questions Asked</span>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <div className="flex justify-center flex-col items-center mt-10 mb-10">
          <span className="text-4xl ">Trending Products</span>
          <img className="mt-[20px]" src={Leaf} alt="" />
        </div>
      </div>

      <div className="flex justify-center items-center flex-wrap  gap-5">
        {products.slice(0, 4).map((item) => (
          <div className="flex justify-center items-center flex-col flex-wrap">
            <div className="w-[350px] h-[350px]">
              <img src={item.product_image} alt="" className="w-[100%]" />
            </div>
            <span className="text-gray-300">{item.product_category}</span>
            <span className="font-bold">{item.product_name}</span>
            <span className="font-medium">Rs. {item.product_price}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-center">
          <button
            className="bg-green-700 text-white rounded-[5px] text-[20px] p-2 cursor-pointer"
            onClick={handleView}
          >
            View All
          </button>
        </div>

      <div className="mt-20 mb-10 flex flex-col">
        <hr className="text-gray-200" />
        <div className="flex items-center justify-center gap-2">
          <div>
            <FaRegCopyright className="text-gray-500 ml-20 mt-5" />
          </div>
          <span className="mt-4">2025 Organic Products</span>
        </div>
      </div>
    </>
  );
}

export default BuyerDashboard;
