import React from "react";
import Navbar from "./Navbar.jsx";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/logo.png";
import axios from "axios";
import { useState } from "react";

function Account() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    role: "buyer",
  });

  function handleFormChange(e) {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  }

  async function handleSignup(e) {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3000/api/usersignup",
        formData
      );
      console.log(res.data.token);
      alert("Account Created Successfully");

      localStorage.setItem("AuthToken", res.data.token);

      setFormData({
        first_name: "",
        last_name: "",
        email: "",
        password: "",
        role: "buyer",
      });

      navigate("/signin")

    } catch (err) {
      console.log("Registration Failed");
    }
  }

  const handleClick = () => {
    navigate("/");
  };

  const handleSignin = () => {
    navigate("/signin");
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
      </div>
      <div className=" flex flex-col justify-center items-center mt-8">
        <div>
          <span className="text-4xl text-green-500 ">Create Your Account</span>
        </div>

        <form
          className="flex flex-col space-y-4 w-1/4 m-auto mt-10"
          onSubmit={handleSignup}
        >
          <div className="flex flex-col">
            <label className="text-gray-400">First Name</label>
            <input
              id="first_name"
              name="first_name"
              value={formData.first_name}
              onChange={handleFormChange}
              className="border-1 border-gray-400 px-2 py-1 rounded-sm"
              type="text"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-gray-400">Last Name</label>
            <input
              id="last_name"
              name="last_name"
              value={formData.last_name}
              onChange={handleFormChange}
              className="border-1 border-gray-400 px-2 py-1 rounded-sm"
              type="text"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-gray-400">Email</label>
            <input
              id="email"
              name="email"
              value={formData.email}
              onChange={handleFormChange}
              className="border-1 border-gray-400 px-2 py-1 rounded-sm"
              type="text"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-gray-400">Password</label>
            <input
              id="password"
              name="password"
              value={formData.password}
              onChange={handleFormChange}
              className="border-1 border-gray-400 px-2 py-1 rounded-sm"
              type="password"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-gray-400">Signup As:</label>
            <select
              name="role"
              id="role"
              value={formData.role}
              onChange={handleFormChange}
              className="border-1 border-gray-400 px-2 py-1 rounded-sm cursor-pointer"
            >
              <option value="buyer">Buyer</option>
              <option value="seller">Seller</option>
            </select>
          </div>

          <button className="bg-green-700 text-white px-2 py-1 rounded-sm cursor-pointer text-[22px]">
            Sign Up
          </button>

          <div className="flex items-center justify-center">
            <span>
              Already have an Account ?{" "}
              <button
                className="text-blue-700 cursor-pointer"
                onClick={handleSignin}
              >
                Sign In
              </button>
            </span>
          </div>
        </form>
      </div>
    </>
  );
}

export default Account;
