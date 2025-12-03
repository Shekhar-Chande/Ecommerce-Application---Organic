import React from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/logo.png";
import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { authActions } from "../features/authSlice";

function Signin() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3000/api/usersignin",
        formData
      );

      console.log(res);
      localStorage.setItem("token", res.data.token);

      dispatch(
        authActions.authDetails({
          userFirstName: res.data.user.first_name,
          userEmail: res.data.user.email,
          userRole: res.data.user.role,
        })
      );

      setFormData({
        email: "",
        password: "",
      });

      navigate("/dashboard");
    } catch (err) {
      if (err.response && err.response.status === 400) {
        const errorMessage = "User not found or invalid credentials";
        console.log(errorMessage);
      } else {
        console.log("Error:", err);
      }
    }
  };

  const handleClick = () => {
    navigate("/");
  };

  const handleSignup = () => {
    navigate("/signup");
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
          <span className="text-2xl text-green-500 ">Sign In Your Account</span>
        </div>

        <form
          className="flex flex-col space-y-4 w-1/4 m-auto mt-10"
          onSubmit={handleSubmit}
        >
          <div className="flex flex-col">
            <label className="text-gray-400">Email</label>
            <input
              name="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              className="border-1 border-gray-400 px-2 py-1 rounded-sm"
              type="text"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-gray-400">Password</label>
            <input
              name="password"
              id="password"
              value={formData.password}
              onChange={handleChange}
              className="border-1 border-gray-400 px-2 py-1 rounded-sm"
              type="password"
            />
          </div>

          <button className="bg-green-700 text-white px-2 py-1 rounded-sm cursor-pointer text-[22px]">
            Login
          </button>

          <div className="flex items-center justify-center">
            <span>
              Don't have an Account ?{" "}
              <button
                className="text-blue-700 cursor-pointer"
                onClick={handleSignup}
              >
                Sign Up
              </button>
            </span>
          </div>
        </form>
      </div>
    </>
  );
}

export default Signin;
