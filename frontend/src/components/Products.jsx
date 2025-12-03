import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LoggedAuth from "./loggedAuth";
import Navbar from "./Navbar";
import AddToCartButton from "./AddToCartButton";

function Products() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
   const [selectedCategory, setSelectedCategory] = useState("");


  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/fetchProduct");
        const data = await response.json();
        setProducts(data.data.fetchedProduct);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    //  return product.product_name.toLowerCase().includes(searchTerm.toLowerCase());
       const matchesSearch = product.product_name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    // Check if the product's category matches the selected one.
    // Assumes your product object has a `product_category` field.
    // If no category is selected (empty string), this condition is always true.
    const matchesCategory =
      selectedCategory === "" || product.product_category === selectedCategory;

    // Return true only if both conditions are met
    return matchesSearch && matchesCategory;
    });


  return (
    <>
      <div className="mb-[-40px]">
        {localStorage.getItem("token") ? <LoggedAuth /> : <Navbar />}

        <div className="flex items-center justify-center gap-[30px]">
          <input
            type="text"
            className="text-[18px] pl-2 pr-12 pt-2 pb-2 border-1 border-gray-400 rounded-[10px] focus:outline-none"
            placeholder="Search Products......"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            name=""
            id=""
            className="cursor-pointer border-1 border-gray-400 pl-2 pr-12 pt-2 pb-2 rounded-[10px]"
            onChange={(e) => setSelectedCategory(e.target.value)}
            value={selectedCategory}
          >
            <option value="" disabled selected hidden>
              Sort by Category
            </option>
            <option value="Groceries">Groceries</option>
            <option value="Medicine">Medicine</option>
            <option value="Health Supplement">Health Supplement</option>
          </select>
        </div>
      </div>
      <div className="bg-white">
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
          <h2 className="sr-only">Products</h2>

          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">

            {filteredProducts.length > 0 ? (
              filteredProducts.map((item) => (
                <Link href="#" className="group" key={item._id}>
                  <img
                    src={item.product_image}
                    className="aspect-square w-full rounded-lg bg-gray-200 object-cover group-hover:opacity-75 xl:aspect-7/8"
                  />
                  <div className="flex items-center justify-between">
                    
                  <div>
                  <h3 className="mt-4 text-sm text-gray-700">
                    {item.product_name}
                  </h3>
                  <p className="mt-1 text-lg font-medium text-gray-900">
                    Rs. {item.product_price}
                  </p>
                  </div>
                  <div>
                    <AddToCartButton products={item}/>
                  </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="text-center text-lg text-gray-500 col-span-full">
                No products found.
              </div>
            )}
          </div>


        </div>
      </div>

    </>
  );
}

export default Products;
