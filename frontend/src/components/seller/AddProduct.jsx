import React from "react";
import { useState, useRef } from "react";
import { useSelector } from "react-redux";
import axios from "axios";

function AddProduct() {
  const userEmail = useSelector((state) => state.auth.userEmail);
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState({
    seller_email: userEmail,
    product_name: "",
    product_stock: "",
    product_price: "",
    product_description: "",
    product_image: null,
    product_category: "Groceries",
  });

  const handleFormChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "product_image" && files) {
      setFormData((prevState) => ({
        ...prevState,
        [name]: files[0], // Store the file object itself
      }));
    } else {
      setFormData((prevState) => ({
        ...prevState,
        [name]: value,
      }));
    }
  };

  const handleProductAdd = async (e) => {
    e.preventDefault();
    const newFormData = new FormData();
    newFormData.append("seller_email", formData.seller_email);
    newFormData.append("product_name", formData.product_name);
    newFormData.append("product_stock", formData.product_stock);
    newFormData.append("product_price", formData.product_price);
    newFormData.append("product_description", formData.product_description);
    newFormData.append("product_image", formData.product_image);
    newFormData.append("product_category", formData.product_category);

    try {
      const res = await axios.post(
        "http://localhost:3000/api/addproduct",
        newFormData,
        {
          headers: {
            "Content-Type": "multipart/form-data", // Important header for file uploads
          },
        }
      );
      alert("Data Added Successfully");

      setFormData({
        seller_email: userEmail,
        product_name: "",
        product_stock: "",
        product_price: "",
        product_description: "",
        product_image: null,
        product_category: "",
      });

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error) {
      console.error("Error Publishing Product:", error);
    }
  };

  return (
    <>
      <div className=" flex flex-col justify-center items-center mt-8">
        {/* <div>
          <span className="text-4xl text-green-500 ">Create Your Account</span>
        </div> */}

        <form
          className="flex flex-col space-y-4 w-1/3 m-auto mt-10"
          onSubmit={handleProductAdd}
        >
          <div className="flex flex-col">
            <label className="text-gray-400">Product Name</label>
            <input
              id="product_name"
              name="product_name"
              value={formData.product_name}
              onChange={handleFormChange}
              className="border-1 border-gray-400 px-2 py-1 rounded-sm"
              type="text"
            />
          </div>

          <div className="flex gap-3">
            <div>
              <div className="flex flex-col">
                <label className="text-gray-400">Stock</label>
                <input
                  id="product_stock"
                  name="product_stock"
                  value={formData.product_stock}
                  onChange={handleFormChange}
                  className="border-1 border-gray-400 px-2 py-1 rounded-sm"
                  type="number"
                  min={0}
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-gray-400">Price</label>
              <input
                id="product_price"
                name="product_price"
                value={formData.product_price}
                onChange={handleFormChange}
                className="border-1 border-gray-400 px-2 py-1 rounded-sm"
                type="text"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <label className="text-gray-400">Description</label>
            <textarea
              id="product_description"
              name="product_description"
              value={formData.product_description}
              onChange={handleFormChange}
              className="border-1 border-gray-400 px-2 py-1 rounded-sm"
              type="text"
              rows={10}
            />
          </div>

          <div className="flex flex-col">
            <label className="text-gray-400 ">Image</label>
            <input
              id="product_image"
              name="product_image"
              accept="image/*"
              onChange={handleFormChange}
              className="border-1 border-gray-400 px-2 py-1 rounded-sm cursor-pointer"
              ref={fileInputRef}
              type="file"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-gray-400">Category</label>
            <select
              name="product_category"
              id="product_category"
              value={formData.product_category}
              onChange={handleFormChange}
              className="border-1 border-gray-400 px-2 py-1 rounded-sm cursor-pointer"
            >
              <option value="groceries">Groceries</option>
              <option value="health">Health Supplement</option>
              <option value="Medicine">Medicine</option>
            </select>
          </div>

          <button className="bg-green-700 text-white px-2 py-1 rounded-sm cursor-pointer text-[22px]">
            Add Product
          </button>
        </form>
      </div>
    </>
  );
}

export default AddProduct;
