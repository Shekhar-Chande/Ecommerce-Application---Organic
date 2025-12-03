import React from "react";
import { useNavigate } from "react-router-dom";

function NavButtons() {
  const navigate = useNavigate();

  const handleSignup = () => {
    navigate("/signup");
  };

  const handleLogin = () =>{
    navigate("/signin")
  }

  return (
    <>
      <div className="flex items-center space-x-4">
        <div>
          <span className="text-black text-[20px] cursor-pointer hover:text-green-800"  onClick={handleLogin}>Login</span>
        </div>
        <div>
          <span className="text-black text-[20px] cursor-pointer hover:text-green-800" onClick={handleSignup}>
            Account
          </span>
        </div>
      </div>
    </>
  );
}

export default NavButtons;
