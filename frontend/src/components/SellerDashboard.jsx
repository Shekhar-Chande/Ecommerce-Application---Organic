import React, { useState } from "react";
import AuthNav from "./Authnav";
import AddProduct from "./seller/AddProduct";
import ProductForm from "./seller/ProductForm";
import SellerOrders from "./seller/SellerOrders";

function SellerDashboard() {
  const[activeMenu, setActiveMenu] = useState("Dashboard")

const renderComponent = () =>{
  if(activeMenu ==="Add New Product"){
    return <AddProduct/>
  }
  else if (activeMenu === "Orders"){
    return <SellerOrders/>
  }
  else if (activeMenu === "Dashboard"){
    return <ProductForm/>
  }
}

  return (
    <>
      <AuthNav activeMenu={activeMenu} setActiveMenu={setActiveMenu}/>
      {renderComponent()}
    </>
  );
}

export default SellerDashboard;
