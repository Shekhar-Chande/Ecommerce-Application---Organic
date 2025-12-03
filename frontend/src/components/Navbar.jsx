import React, { useState } from "react";
import Logo from "../assets/logo.png";
import NavButtons from "./NavButtons";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const [items, setItems] = useState(true);

  const handleClick = () => {
    navigate("/");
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

        {items && (
          <div className="flex gap-8">
            <NavButtons />
          </div>
        )}
      </div>
    </>
  );
}

export default Navbar;
