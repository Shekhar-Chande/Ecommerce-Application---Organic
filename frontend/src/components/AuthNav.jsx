import React, { useRef, useState } from "react";
import Logo from "../assets/logo.png";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function AuthNav({ activeMenu, setActiveMenu }) {
  const userName = useSelector((state) => state.auth.userFirstName);
  const userRole = useSelector((state) => state.auth.userRole);
 const [activeItem, setActiveItem] = useState("Dashboard");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const handleItemClick = (item) => {
    // setActiveItem(item);
    setActiveMenu(item)
    // Optional: Navigate on tab click
    // navigate(`/${item.toLowerCase().replace(/\s+/g, "-")}`);
  };

  return (
    <>
      {/* Header Section */}
      <div className="flex justify-between ml-4 mr-4">
        <div className="flex justify-between items-center mt-3 px-6">
          <div>
            <img src={Logo} alt="Logo" className="w-30 h-20" />
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 px-6">
          <ul className="flex gap-8 items-center cursor-pointer">
            {["Dashboard", "Add New Product", "Orders"].map((item) => (
              <li
                key={item}
                className={`p-[10px] rounded-xl text-[16px] transition-all duration-200 ${
               
                  activeMenu === item
                    ? "bg-green-600 text-white"
                    : "bg-white text-black hover:bg-gray-100"
                }`}
                onClick={() => handleItemClick(item)}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex flex-col text-right">
            <span className="text-[20px]">Welcome Back</span>
            <span className="text-gray-600 uppercase">{userName}</span>
            <span className="text-gray-400 uppercase">({userRole})</span>
          </div>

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

export default AuthNav;
