import React from "react";
import { useSelector } from "react-redux";
import Logo from "../assets/logo.png";
import CartIcon from "./CartIcon";
import { useNavigate } from "react-router-dom";

function LoggedAuth() {
  const navigate = useNavigate();
  const userName = useSelector((state) => state.auth.userFirstName);
  const userRole = useSelector((state) => state.auth.userRole);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <>
      <div className="flex justify-between items-center text-white p-4 ml-5 mr-5 cursor-pointer">
        <div>
          <img src={Logo} alt="Logo" className="w-30 h-20" />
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
    </>
  );
}

export default LoggedAuth;
