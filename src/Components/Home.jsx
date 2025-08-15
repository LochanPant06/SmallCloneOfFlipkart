import React, { useContext, useEffect, useState } from "react";
import Navbar from "./Navbar";
import { Link, useLocation } from "react-router-dom";
import { ProductContext } from "../Utils/Context";
import Loading from "./Loading";
import axios from "../Utils/axios";

// ./ matlab current folder; ../ matlab ek folder upar, aur bina ./ ya ../, npm package import hota hai.

function Home() {
  const [product] = useContext(ProductContext);
  //data magaya from context file

  // Kya context value hamesha array hoti hai?
  // Nahi. Jo bhi aap provider mein value={...} pass karenge, wo return hoga. Common patterns:

  // Array – [state, setter] (React hooks style).

  // Object – { products, setProducts } (jab multiple items share karne ho).

  // Primitive – string, number, boolean, etc.

  console.log(product);

  const [filterProducts, setfilterProducts] = useState(null);

  const { search } = useLocation();
  // ye upper se category dega
  const category = decodeURIComponent(search.split("=")[1]);


// ye jayada safer hai use karna 

// const { search } = useLocation(); // e.g. "?category=electronics&sort=asc&page=2" //ye cheez navbar mai bana rakhi hai hamne 
// const params = new URLSearchParams(search);

// const category = params.get("category"); // "electronics"
// const sort = params.get("sort");         // "asc"
// const page = params.get("page");         // "2"





  // jo bhi data aa raha hai use normal string mai convert kar diya hai
  // console.log(category);

  // aab seen ye ho raha hai ke suru mai null value mil rahe hai so we ndont want it so we use async await

  const getproductcategory = async () => {
    try {
      const { data } = await axios.get(`/products/category/${category}`);
      setfilterProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (!filterProducts || category == "undefined") {
      setfilterProducts(product);
    }
    if (category != "undefined") {
      // getproductscategory();
      setfilterProducts(product.filter((p) => p.category == category));
    }
  }, [category, product]);

  
  return product ? (
    <>
      {/* <Navbar /> */}
      <div className="h-full w-[85%] p-10 pt-[5%] flex flex-wrap oveflow-x-hidden oveflow-y-auto">
        {filterProducts &&
          filterProducts.map((p, i) => (
            <Link
              key={i}
              to={`/details/${p.id}`}
              className="mr-3 mb-3 card p-3 border shadow rounded w-[15%] h-[30vh] flex-col flex justify-center items-center"
            >
              <div
                className=" mb-3 w-full h-[80%] bg-contain bg-no-repeat bg-center hover:scale-110"
                style={{
                  backgroundImage: `url(${p.image})`,
                }}
              ></div>
              <h1>{p.title}.</h1>
            </Link>
          ))}
      </div>
    </>
  ) : (
    <Loading />
  );
}

export default Home;

{
  /* <Link to="/details">Details</Link> */
}

//  {products?.map((p,i) => (
//   jo bhi data hai                             // ek to ye mthd hai return karne ka ye tab mai jab hum yahi chalana chahate hai hai nahi to ek mthd or hai
//  )

// note yaha pe rhamne asyn await lagaya hai to intial value null hai to phele null show hoga then data call hoga fir call kara hua data aayega
// aab jab aa nahi jat tab tak hum agar kuch show nahi  karna chahate hai to just uppe rwahi cheez kar sakte hai

{
  /* <Navbar /> */
}
{
  /* <div className="h-full w-[85%] p-10 pt-[5%] flex flex-wrap oveflow-x-hidden oveflow-y-auto">
  {products?.map((p, i) => (
    <Link
      key={i}
      to="/details/1"
      className="mr-3 mb-3 card p-3 border shadow rounded w-[16%] h-[30vh] flex-col flex justify-center items-center"
    >
      <div
        className=" mb-3 w-full h-[80%] bg-contain bg-no-repeat bg-center hover:scale-110"
        style={{
          backgroundImage: `url(${p.image})`,
        }}
      ></div>
      <h1>{p.title}.</h1>
    </Link>
  ))}
</div>; */
}
