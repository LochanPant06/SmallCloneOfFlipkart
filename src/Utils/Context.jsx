// first install axios in terminal by : npm i axios
import React, { createContext, useEffect, useState } from "react";
import axios from "./axios";


// import axiosInstance from "../Utils/axios";   //jo hamne aapna axios banaya hai us se data aise maga rahe hai 



// Aap yahan axios naam ke variable ko import kar rahe ho—but npm package se nahi, aapki usi project ke file system se.
// ./ kyu use kara yha per

export const ProductContext = createContext();

function Context(props) {
  const [products, setproducts] = useState(
    JSON.parse(localStorage.getItem("products")) || null
  );

  // ye saab jo comment kara hai wo actually mai use hota hai yaha per koi dikkat aa rahe the tab hamne automatic applicationmai jake direct products save kare hai nahi to hum ye neeche wala method he use karte

  // // Aap bas "products" likh rahe hain, kyunki baseURL (https://fakestoreapi.com/) already set hai. Final URL automatically https://fakestoreapi.com/products ban jaata hai.


  // const getproducts = async () => {
  //   try {
  //     const { data } = await axios("/products");
  //     setproducts(data);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  // console.log(products);

  // useEffect(() => {
  //   getproducts();
  // }, []);


  return (
    <ProductContext.Provider value={[products, setproducts]}>
      {props.children}
    </ProductContext.Provider>
  );
}

export default Context;



// PRACTISE

// const productsData = async () =>{
//   try{
//     const axiosPro = await axiosInstance.get("/products");
//     setUser(axiosPro.data);
//   }
//   catch(err){
//     console.log(`${err} error is comming`);

//   };



// }

// useEffect(()=>{
// productsData();
// },[])

 