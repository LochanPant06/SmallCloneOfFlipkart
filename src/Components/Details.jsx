import React, { useContext, useEffect, useState } from "react";
// import axios from "../Utils/axios";
import { useNavigate, useParams } from "react-router-dom";
import Loading from "./Loading";
import { ProductContext } from "../Utils/Context";
import { Link } from "react-router-dom";

function Details() {
  const navigate = useNavigate();
  const [products, setproducts] = useContext(ProductContext);
  const [product, setproduct] = useState(null);

  const { id } = useParams();


  // console.log(id);

  // hamne waha home mai link use kara tha aab us link per jab click hoga to upper browser update hoga and use params se hum uske id le lenge

  //prams object return karta hai

  // const getsingleproduct = async () => {
  //   try {
  //     const { data } = await axios.get(`/products/${id}`);

  //     // yaha humaxios ko call de rahei hai tabhi  (`/products/${id}`)  ye likh rahe hai to aab hame ise save bhi karna padega to hum use state use kar rahe hai
  //     // per phele wale case mai aaisa nahi tha usmia hamre pass data tha use call karke wha save kara tha yaha naya data hai to naya save ho raha hai

  //     // product ke id ka pura data nikal liya (ye sab fake api store se pata chalega ke kaise likhna hai)
  //     // ("https://fakestoreapi.in/api/products/2")  actually mai ye hai to products tak to theek hai per then har product ke id alag hai to usse aaise handle karenge
  //     // console.log(data);
  //     setproduct(data);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  
  useEffect(() => {
    if (!product) {
      setproduct(products.filter((p) => p.id == id)[0]);
    }
  }, []);

  const ProductDeleteHandler = (id) => {
    const FilteredProducts = products.filter((p) => p.id !== id);
    setproducts(FilteredProducts);
    localStorage.setItem("products", JSON.stringify(FilteredProducts));
    navigate("/");
  };

  return product ? (
    <div className="w-screen h-screen flex justify-center items-center bg-zinc-100">
      <div className=" flex border w-1/2 h-1/2 shadow-xl shadow-zinc-500/50 shadow-[0_0_10px_rgba(1,1,1,1)]">
        <div className="w-[30%] flex item-center justify-center overflow-hidden mr-10 ">
          <img
            className=" w-full h-full object-fit"
            src={product.image}
            alt="Product"
          />
        </div>
        <div className="w-[60%] mr-[5px] p-3 flex flex-col gap-3 justify-center">
          <h1 className="font-semibold text-2xl ">{product.title}</h1>
          <h2 className="text-md ">{product.category}</h2>
          <h3 className="text-md text-blue-600 font-semibold">
            ${product.price}
          </h3>
          <p className="text-sm mt-4">{product.description}</p>
          <div className="flex gap-10 ">
            <Link to={`/edit/${product.id}`} className="inline-flex items-center justify-center border-2 border-green-300 rounded-full w-[80px] h-[40px] font-semibold text-md text-green-300">
              Edit
            </Link>
            <button
              onClick={() => ProductDeleteHandler(product.id)}
              className=" border-2 border-red-300 rounded-full w-[80px] h-[40px] px-2 py-1 font-semibold text-md text-red-300"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <Loading />
  );
}

export default Details;
