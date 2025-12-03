import React from "react";
import { useSelector } from "react-redux";
import BuyerDashboard from "./BuyerDashboard";
import SellerDashboard from "./SellerDashboard";

function Dashboard() {
  // const userEmail = useSelector((state)=> state.auth.userEmail)
  const userRole = useSelector((state) => state.auth.userRole);
  return <>{userRole === "buyer" ? <BuyerDashboard /> : <SellerDashboard />}</>;
}

export default Dashboard;
