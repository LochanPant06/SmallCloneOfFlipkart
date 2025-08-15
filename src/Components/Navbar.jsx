import React, { useContext } from "react";
import { ProductContext } from "../Utils/Context";
import { Link } from "react-router-dom";

function Navbar() {
  const [products] = useContext(ProductContext);

  // jitne bhi distint cheeze hai unka set dega arry mai
  let distinct_category =
    products && products.reduce((acc, cv) => [...acc, cv.category], []);

  //     reduce iterates over the products array:

  // acc (accumulator) starts as an empty array ([]).

  // For each product cv, it takes the previous accumulator array (acc) and adds (spread operator ...) the current product's category.

  // This creates an array of categories from all products.

  distinct_category = [...new Set(distinct_category)];

  // NEW SET KA KAM

  // new Set(["electronics", "jewelery", "electronics"])  // Set { "electronics", "jewelery" }

  // distinct_category = ["electronics", "jewelery"]

  // console.log(distinct_category);




// 1- red  2- green 3-blue and 4- is alpha value

// Math.random()—a random number between 0 (inclusive) and 1 (exclusive)

// Multiplied by 255 (for RGB, since the values must be between 0 and 255)

// .toFixed()—rounds the number to 0 decimal places (returns a string with integer value)

const color = () => {
  return `rgba(
    ${(Math.random() * 255).toFixed()},   
    ${(Math.random() * 255).toFixed()},  
    ${(Math.random() * 255).toFixed()},
    ${Math.random().toFixed(2)})`; 
    // 2 decimal alpha between 0 and 1
};


  return (
    <>
      <nav className="w-[15%] h-full bg-zinc-100 flex flex-col items-center pt-5">
        <a
          className="py-3 px-5 border rounded border-blue-200 text-blue-300"
          href="/create"
        >
          Add New Product
        </a>
        <hr className="my-3 w-[80%]" />
        <h1 className="text-2xl mb-3 w-[80%]">Category Filter</h1>
        <div className=" w-[80%]  ">
          {distinct_category.map((c, i) => (
            <Link
              key={i}
              to={`/?category=${c}`}
              className="flex items-center mb-3"
            >
              <span
                style={{ backgroundColor: color() }}
                className="w-[15px] h-[15px] rounded-full mr-2"
              ></span>
              {c}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}

export default Navbar;

// galtiya

// no1 : kabhi bhi cheezo ko div mai matt daloo else simple open and closed bracket mai daalo
