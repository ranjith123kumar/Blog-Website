import { useEffect, useState } from "react";
import Productservice from "./Services";
import { Link } from "react-router";

const Getproduct = () => {
  const [product, setProduct] = useState([]);

  const fetchProduct = async () => {
    try {
      const response = await Productservice.get();
      console.log("API",response)
      setProduct(response.data);
    } catch (error) {
      console.error("Fetching product error", error);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  const handleDelete = async (id) => {
    try {
      await Productservice.remove(id);
      alert("Product deleted successfully");
      setProduct((prevProduct) =>
        prevProduct.filter((value) => value._id !== id)
      );
    } catch (error) {
      console.error("Deleting error", error);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center">
        <h1 className="text-4xl p-4">Product Lists</h1>
        <Link to="/create"className="bg-green-500 text-white h-[25%] mt-5 text-center p-2 me-4 rounded-2xl hover:bg-green-600">Add Product</Link>
      </div>
      <div className="grid grid-cols-4">
        {product.map((value) => (
          <div key={value._id}className="bg-pink-200 rounded-2xl m-2 p-5 text-2xl">
            <p className="truncate font-bold">Title: {value.title}</p>
            <p className="text-base mt-2">Author: {value.author}</p>
            <p className="text-base mt-1">{value.content}</p>
            <div className="mt-4 text-xl flex justify-around">
              <button className="bg-red-500 text-white p-2 rounded-2xl hover:bg-red-600"onClick={() => handleDelete(value._id)}>Delete</button>
              <Link to={`/update/${value._id}`}className="bg-blue-500 text-white p-2 rounded-2xl hover:bg-blue-600">Update</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Getproduct;
