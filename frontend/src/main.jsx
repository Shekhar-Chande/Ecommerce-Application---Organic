import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Account from "./components/Account.jsx";
import Signin from "./components/Signin.jsx";
import { Provider } from "react-redux";
import organicStore from "./store.js";
import React from "react";
import App from "./App.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Products from "./components/Products.jsx";
import ProtectedRoute from "./components/protectedRoute.jsx";
import { ToastContainer } from "react-toastify";


const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/signup", element: <Account /> },
  { path: "/signin", element: <Signin /> },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
  },
  { path: "/products", element: <Products /> },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={organicStore}>
      <RouterProvider router={router} />
    </Provider>
    <ToastContainer
      position="top-center"
      autoClose={1000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="colored"
    />
  </StrictMode>
);
